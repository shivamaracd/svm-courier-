import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../client.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-add-client',
  templateUrl: './add-client.component.html',
  styleUrls: ['./add-client.component.scss'],
})
export class AddClientComponent implements OnInit {
  GeneratedClientId: string = '';
  @ViewChild('fileInput') fileInput!: ElementRef;
  clientForm!: FormGroup;
  emailError: string = '';
  profilePic: string | null = null;
  defaultPic: string = '../../../assets/images/image/user-profile.png';
  constructor(
    private toest: NgToastService,
    private ngxLoader: NgxUiLoaderService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private service: ClientService
  ) {
    this.clientForm = this.fb.group({
      client_name: ['', [Validators.required]],
      client_description: [''],
      client_address: ['', [Validators.required]],
      client_address2: [''],
      mobile_no: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      city: ['', [Validators.required]],
      state: [''],
      country: [''],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      gst_no: ['', [Validators.pattern('^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$')]],
      email: ['', [Validators.required, Validators.email]],
      bank_name: [''],
      account_name: [''],
      account_number: [''],
      ifsc_code: ['', [Validators.pattern('^[A-Z]{4}0[A-Z0-9]{6}$')]],
      bank_city: [''],
      bank_state: [''],
      bank_country: [''],
      bank_pincode: [''],
      bank_email: [''],
      alias_name: [''],
      branch_name: [''],
      billing_company_name: [''],
      billing_company_address: [''],
    });
  }
  data: any;
  ngOnInit(): void {
    this.data = this.route.snapshot.paramMap.get('id');
    console.log(this.data);
    if (this.data) {
      this.service.editData(this.data).subscribe(
        (res) => {
          console.log('edit value', res);
          if (res && res.data && res.data.length > 0) {
            const clientData = res.data[0];
            this.clientForm.patchValue({
              client_name: clientData.client_name || '',
              client_description: clientData.client_description || '',
              client_address: clientData.client_address || '',
              client_address2: clientData.client_address2 || '',
              mobile_no: clientData.mobile_no || '',
              city: clientData.city || '',
              state: clientData.state || '',
              country: clientData.country || '',
              pincode: clientData.pincode || '',
              gst_no: clientData.gst_no || '',
              email: clientData.email || '',
              bank_name: clientData.bank_name || '',
              account_name: clientData.account_name || '',
              account_number: clientData.account_number || '',
              ifsc_code: clientData.ifsc_code || '',
              bank_city: clientData.bank_city || '',
              bank_state: clientData.bank_state || '',
              bank_country: clientData.bank_country || '',
              bank_pincode: clientData.bank_pincode || '',
              bank_email: clientData.bank_email || '',
              alias_name: clientData.alias_name || '',
              branch_name: clientData.branch_name || '',
              billing_company_name: clientData.billing_company_name || '',
              billing_company_address: clientData.billing_company_address || '',
            });
          } else {
            console.error('No client data found');
            this.toest.error({ detail: 'No client data found', summary: 'Error' });
          }
        },
        (error) => {
          console.error('Error fetching client data:', error);
          this.toest.error({ detail: 'Error fetching client data', summary: 'Error' });
        }
      );
    }

    // Generate client ID property
    this.GeneratedClientId = '';

    // Check if this is a new client or editing existing
    if (!this.data) {
      // Generate a new client ID for new clients
      this.generateClientId();
    } else {
      // For existing clients, fetch the ID from the response
      this.service.editData(this.data).subscribe((res) => {
        if (res.data && res.data.length > 0) {
          this.GeneratedClientId = res.data[0].client_id || 'N/A';
        }
      });
    }
  }

  // Method to generate a unique client ID
  generateClientId(): void {
    // Format: CL followed by a 6-digit sequential number (CL000001)
    this.service.getLastClientId().subscribe(
      (lastId: any) => {
        let nextNumber = 1; // Default start with 1

        if (lastId && lastId.length > 2) {
          // Extract the numeric part and increment
          const numericPart = parseInt(lastId.substring(2), 10);
          if (!isNaN(numericPart)) {
            nextNumber = numericPart + 1;
          }
        }

        // Format with leading zeros to ensure 6 digits
        const formattedNumber = nextNumber.toString().padStart(6, '0');
        this.GeneratedClientId = `CL${formattedNumber}`;
      },
      (error: any) => {
        console.error('Error fetching last client ID:', error);
        // Fallback in case of error
        this.GeneratedClientId = 'CL000001';
      }
    );


  }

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

  onDelete(){
    // if (!confirm('Are you sure, you want to delete this Client!')) {
    //   return ;
    // }
    console.log('delete', this.data);
    if (this.data) {
      this.service.deleteService(this.data).subscribe(res => {
        if (res.error == 0) {
          alert(res.message)
          this.router.navigate(['client/client']);

          // this.getData();
        } else {
          alert(res.message)
          this.router.navigate(['client/client']);

          // this.getData();
        }
      }, error => {
        console.log(error)
      })
    }
  }

  onSubmit() {
    console.log('Form Data:', this.clientForm.value);
    if (this.clientForm.valid) {
      if (this.data) {
        console.log('edit', this.data, this.clientForm.value);
        let value = { id: this.data, data: this.clientForm.value };
        this.ngxLoader.start();
        this.service.editClient(value).subscribe((res) => {
          console.log(res);
          this.toest.success({
            detail: res.message,
            summary: 'Post Successfully',
          });
          this.router.navigate(['client/client']);
          this.ngxLoader.stop();
        });
      } else {
        console.log('new', this.clientForm.value);
        this.ngxLoader.start(); 
        this.service.saveService(this.clientForm.value).subscribe((res) => {
          console.log(res);
          this.toest.success({
            detail: res.message,
            summary: 'Post Successfully',
          });
          this.router.navigate(['client/client']);
          this.ngxLoader.stop();
        });
      }
    } else {
      this.validateAllFormFields(this.clientForm); // Show error messages for invalid fields
    }
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof FormGroup) {
        this.validateAllFormFields(control);
      } else {
        control?.markAsTouched({ onlySelf: true });
      }
    });
  }

  onCancel(): void {
    this.clientForm.reset();
    this.profilePic = null; // Reset profile picture
    this.router.navigate(['/client/client']);
  }

  onBack(): void {
    this.router.navigate(['/client/client']); // Navigate back to member list or previous page
  }
}
