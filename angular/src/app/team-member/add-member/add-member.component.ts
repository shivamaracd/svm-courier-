import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
declare var bootstrap: any;
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';  // To navigate on 'Back'
import { TeamMemberService } from '../team-member.service';
import { NgToastService } from 'ng-angular-popup';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { CountryStateCityService, Country, State, City } from '../../shared/services/country-state-city.service';

@Component({
  selector: 'app-add-member',
  templateUrl: './add-member.component.html',
  styleUrls: ['./add-member.component.scss']
})
export class AddMemberComponent implements OnInit {
  GeneratedClientId: string = 'UC000001';
  @ViewChild('fileInput') fileInput!: ElementRef;
  memberForm!: FormGroup;
  emailError: string = '';
  passwordMatchError: boolean = false;
  profilePic: string | null = null;
  defaultPic: string = '../../../assets/images/image/user-profile.png';  // Default profile picture
  data: any;

  // Password visibility toggles
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  // Country, state, city lists
  countries: Country[] = [];
  states: State[] = [];
  cities: City[] = [];

  roleForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private service: TeamMemberService,
    private toaster: NgToastService,
    private ngxLoader: NgxUiLoaderService,
    private route: ActivatedRoute,
    private locationService: CountryStateCityService
  ) {
    this.memberForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobileNo: ['', Validators.required],
      userName: ['', Validators.required],
      address: ['', Validators.required],
      address2: [''],  // Optional secondary address
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      country: [''],
      state: [''],
      city: [''],
      pincode: [''],
      role: [''],
      // Bank details
      bank_name: [''],
      account_number: [''],
      account_name: [''],
      ifsc_code: [''],
      bank_city: [''],
      bank_state: [''],
      bank_country: [''],
      bank_pincode: [''],
      bank_email: ['']
    });
    this.roleForm = this.fb.group({
      role: [[]], // Default empty array for multiple selections
    });
  }

  // ngAfterViewInit() {
  //   // $('.selectpicker').selectpicker();
  // }

  editShow: boolean = false;

  ngOnInit(): void {
    this.GeneratedClientId = '';

    // Check if this is a new member or editing existing
    if (!this.data) {
      // Generate a new member ID for new members
      this.generateMemberId();
    } else {
      // For existing members, fetch the ID from the response
      this.service.getMemberById(this.data).subscribe((res) => {
        if (res.data && res.data.length > 0) {
          this.GeneratedClientId = res.data[0].member_id || 'N/A';
        }
      });
    }
    // Add subscription to password and confirmPassword fields
    this.memberForm.get('confirmPassword')?.valueChanges.subscribe(() => {
      this.checkPasswordMatch();
    });

    this.memberForm.get('password')?.valueChanges.subscribe(() => {
      this.checkPasswordMatch();
    });

    // Load countries
    this.loadCountries();

    // Since India is the only country, automatically select it and load its states
    this.memberForm.patchValue({ country: 1 });
    this.loadStates(1);

    // // Add listeners for country and state changes
    // this.memberForm.get('country')?.valueChanges.subscribe(countryId => {
    //   if (countryId) {
    //     this.loadStates(+countryId);
    //     this.memberForm.patchValue({ state: '', city: '' });
    //   }
    // });

    // this.memberForm.get('state')?.valueChanges.subscribe(stateId => {
    //   if (stateId) {
    //     this.loadCities(+stateId);
    //     this.memberForm.patchValue({ city: '' });
    //   }
    // });

    this.data = this.route.snapshot.paramMap.get('id');
    console.log('data', this.data);
    if (this.data) {
      this.service.getMemberById(this.data).subscribe((res) => {
        this.editShow = true;
        console.log('edit value', res);
        console.log('res.data[0]', res.data[0].city);
        this.memberForm.patchValue({
          firstName: res.data[0].firstname,
          lastName: res.data[0].lastname,
          email: res.data[0].email,
          mobileNo: res.data[0].phone_number,
          userName: res.data[0].username,
          password: res.data[0].password,
          confirmPassword: res.data[0].password,
          address: res.data[0].address,
          address2: res.data[0].address2,
          city: res.data[0].city,
          state: res.data[0].state,
          pincode: res.data[0].pincode,
          role: res.data[0].role ? JSON.parse(res.data[0].role) : [],
          bank_name: res.data[0].bank_name,
          account_number: res.data[0].account_number,
          account_name: res.data[0].account_name,
          ifsc_code: res.data[0].ifsc_code,
          bank_city: res.data[0].bank_city,
          bank_state: res.data[0].bank_state,
          bank_country: res.data[0].bank_country,
          bank_pincode: res.data[0].bank_pincode,
          bank_email: res.data[0].bank_email
        });
      });
    }
  }


  menuItems: any[] = [];
  menuPermissions: { [key: string]: boolean } = {};
  menuStructure: any = {};

  updatePermission(index: number, label: string, isMainMenu: boolean, parentLabel?: string) {
    console.log("Permission Update:", {
      index,
      label,
      isMainMenu,
      parentLabel,
      isChecked: this.menuPermissions[label]
    });

    // Store in structured format for saving
    if (isMainMenu) {
      if (!this.menuStructure[label]) {
        this.menuStructure[label] = {
          isEnabled: this.menuPermissions[label],
          subItems: {}
        };
      } else {
        this.menuStructure[label].isEnabled = this.menuPermissions[label];
      }
    } else if (parentLabel) {
      if (!this.menuStructure[parentLabel]) {
        this.menuStructure[parentLabel] = {
          isEnabled: false,
          subItems: {}
        };
      }
      this.menuStructure[parentLabel].subItems[label] = this.menuPermissions[label];
    }

    console.log("Menu Structure:", this.menuStructure);
  }

  goToMenu(id: number) {
    this.router.navigate(['/team/menu', id]);
  }

  openMenuModal() {
    this.service.getAllMenuItems().subscribe(res => {
      console.log(res);
      this.menuItems = res.data;
      // Open modal after data is loaded
      const modalElement = document.getElementById('menuPermissionsModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    })
  }


  closeModal() {
    const modalElement = document.getElementById('menuPermissionsModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  saveMenuPermissions() {
    console.log("Saving Menu Structure:", this.menuStructure);

    // Convert menu structure to array format for API
    const permissionsToSave = [];
    for (const [menuLabel, menuData] of Object.entries(this.menuStructure)) {
      // Add main menu permission
      permissionsToSave.push({
        label: menuLabel,
        isEnabled: (menuData as any).isEnabled,
        isMainMenu: true
      });

      // Add sub-menu permissions
      for (const [subLabel, isEnabled] of Object.entries((menuData as any).subItems)) {
        permissionsToSave.push({
          label: subLabel,
          parentLabel: menuLabel,
          isEnabled: isEnabled,
          isMainMenu: false
        });
      }
    }

    console.log("Permissions to save:", permissionsToSave);

    // If you have user ID, you can save to backend
    if (this.data?.id) {
      this.service.updateUserMenuPermissions(this.data.id, permissionsToSave).subscribe({
        next: (response) => {
          console.log("Permissions saved:", response);
          this.toaster.success({ detail: "Menu permissions updated successfully!" });
          this.closeModal();
        },
        error: (error) => {
          console.error("Error saving permissions:", error);
          this.toaster.error({ detail: "Error updating menu permissions" });
        }
      });
    } else {
      console.warn("No user ID available to save permissions");
      this.toaster.warning({ detail: "Please save user details first" });
    }
  }

  // Delete Member
  deleteMember(id: number) {
    if (!confirm('Are you sure, you want to delete this Member!')) {
      return;
    }
    this.ngxLoader.start();
    this.service.deleteService(id).subscribe(res => {
      console.log(res);
      this.getMember();
      this.toaster.success({ detail: "User deleted successfully!" })
      this.ngxLoader.stop();
    }, err => {
      console.log(err)
    })
  }

  // Load countries
  loadCountries(): void {
    this.locationService.getCountries().subscribe(countries => {
      this.countries = countries;
    });
  }

  // Load states based on country selection
  loadStates(countryId: number): void {
    this.locationService.getStates(countryId).subscribe(states => {
      this.states = states;
    });
  }

  // Load cities based on state selection
  loadCities(stateId: number): void {
    this.locationService.getCities(stateId).subscribe(cities => {
      this.cities = cities;
    });
  }

  // Function to check if passwords match
  checkPasswordMatch(): void {
    const password = this.memberForm.get('password')?.value;
    const confirmPassword = this.memberForm.get('confirmPassword')?.value;

    if (password && confirmPassword) {
      if (password !== confirmPassword) {
        this.passwordMatchError = true;
        this.memberForm.get('confirmPassword')?.setErrors({ mismatch: true });
      } else {
        this.passwordMatchError = false;
        // Only clear errors if there are no other validation errors
        if (!this.memberForm.get('confirmPassword')?.hasError('required')) {
          this.memberForm.get('confirmPassword')?.setErrors(null);
        }
        // Don't call updateValueAndValidity here as it can cause infinite recursion
        // when combined with valueChanges subscriptions
      }
    }
  }

  // onEmailChanges(): void {
  //   this.memberForm.get('email')?.valueChanges.subscribe(email => {
  //     if (email === 'naveenarya@gmail.com') {
  //       this.emailError = 'Email is already exists.';
  //       this.memberForm.get('email')?.setErrors({ exists: true });
  //     } else {
  //       this.emailError = '';
  //     }
  //   });
  // }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.profilePic = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onProfilePicChange(): void {
    this.fileInput.nativeElement.click();
  }

  onSubmit(): void {
    // this.ngxLoader.start();
    // Check password match before submitting
    this.checkPasswordMatch();

    if (this.memberForm.valid && !this.passwordMatchError) {
      if (this.data) {
        console.log('edit', this.data, this.memberForm.value);
        let value = { id: this.data, data: this.memberForm.value };
        this.ngxLoader.start();
        this.service.updateMember(value).subscribe((res: any) => {
          console.log(res);
          this.toaster.success({
            detail: res.message,
            summary: 'Post Successfully',
          });
          this.router.navigate(['team/team']);
          this.ngxLoader.stop();
        });
      } else {
        console.log('Form submitted:', this.memberForm.value);
        this.service.saveMember(this.memberForm.value).subscribe(res => {
          console.log(res);
          this.router.navigate(['/team']);
          this.toaster.success({ detail: "Member created successfully!" })
          this.getMember()
          this.ngxLoader.stop();
        })
      }
    } else {
      this.ngxLoader.stop();
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.memberForm.controls).forEach(key => {
        this.memberForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.memberForm.reset();
    this.profilePic = null;  // Reset profile picture
  }

  onBack(): void {
    this.router.navigate(['/team']);  // Navigate back to member list or previous page
  }

  getMember() {
    this.service.getService().subscribe(res => {
      console.log(res);
    })
  }

  generateMemberId(): void {
    this.GeneratedClientId = '';
    this.service.getService().subscribe(res => {
      console.log(res);
    })
  }
}

