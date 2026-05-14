import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { NgToastService } from 'ng-angular-popup';
import { ManifestsService } from 'src/app/manifests/manifests.service';
import { ShipmentService } from 'src/app/shipment/shipment.service';

@Component({
  selector: 'app-add-manifest-to-forworder',
  templateUrl: './add-manifest-to-forworder.component.html',
  styleUrls: ['./add-manifest-to-forworder.component.scss']
})
export class AddManifestToForworderComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  public manifestForm!: FormGroup;
  public trackingOptions: any
  public emailError: string = '';
  public profilePic: string | null = null;
  defaultPic: string = '../../../assets/images/image/user-profile.png';
  public data: any;
  public nidds: any;
  public tracking_number: any;
  public isDRS: boolean = false;
  constructor(private toest: NgToastService, private ngxLoader: NgxUiLoaderService, private route: ActivatedRoute, private fb: FormBuilder, private router: Router, private service: ManifestsService, private shipment: ShipmentService
  ) {
    this.manifestForm = this.fb.group({
      tracking_number: [''],
      reference_number: [''],
      origin: ['', Validators.required],
      manifest_number: ['', [Validators.required]],
      date: [new Date().toISOString().split('T')[0], Validators.required],
      forwarding_number: [''],
      forwarding_by: [''],
      status: ['In Transit', Validators.required],
      remarks: ['Yes'],
      driver_contact: [''],
      vehicle_number: [''],
      driver_name: [''],
      consignee_name: ['']
    });

  }

  // Form control getters
  get origin() { return this.manifestForm.get('origin'); }
  get manifest_number() { return this.manifestForm.get('manifest_number'); }
  get date() { return this.manifestForm.get('date'); }
  get status() { return this.manifestForm.get('status'); }
  get driver_contact() { return this.manifestForm.get('driver_contact'); }
  get vehicle_number() { return this.manifestForm.get('vehicle_number'); }
  get driver_name() { return this.manifestForm.get('driver_name'); }

  generateManifestNumber(): string {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `MF${year}${month}${day}${random}`;
  }

  isBranch: boolean = false;

  private syncTrackingNumberSelection(): void {
    const target = String(
      this.manifestForm.get('tracking_number')?.value ?? this.tracking_number ?? ''
    ).trim();

    if (!target) return;
    if (!Array.isArray(this.trackingOptions)) return;

    const normalizedOptions = this.trackingOptions.map((item: any) => ({
      ...item,
      awb_no: String(item?.awb_no ?? '').trim()
    }));

    const exists = normalizedOptions.some((item: any) => item.awb_no === target);
    this.trackingOptions = exists ? normalizedOptions : [{ awb_no: target }, ...normalizedOptions];

    // Re-patch (no emit) so <select> definitely picks it up
    this.manifestForm.patchValue({ tracking_number: target }, { emitEvent: false });
  }

  ngOnInit(): void {
    this.getSepment();

    if (!this.route.snapshot.paramMap.get('id')) {
      this.manifestForm.patchValue({
        manifest_number: this.generateManifestNumber()
      });
    }
    // When user selects a tracking number, patch consignee_name from that shipment's consignor_name
    this.manifestForm.get('tracking_number')?.valueChanges.subscribe((awb: string | number) => {
      const val = String(awb ?? '').trim();
      if (!val || !Array.isArray(this.trackingOptions)) return;
      const item = this.trackingOptions.find((o: any) => String(o?.awb_no ?? '').trim() === val);
      if (item?.consignor_name != null && item.consignor_name !== '') {
        this.manifestForm.patchValue({ consignee_name: item.consignor_name }, { emitEvent: false });
        this.manifestForm.patchValue({ origin: item.pickup_point }, { emitEvent: false });
      }
    });

    this.data = this.route.snapshot.paramMap.get('id');
    console.log("data", this.data)
    if (this.data) {
      this.service.getForworderManifestEditValue(this.data).subscribe((res) => {
        console.log('edit value', res);
        if (res.data && res.data.length > 0) {
          const manifest = res.data[0];
          this.nidds = manifest.id
          this.tracking_number = manifest.tracking_number;
          const date = new Date(manifest.date);
          let value = date.toISOString().split('T')[0];
          console.log("manifest", manifest, this.tracking_number)
          this.manifestForm.patchValue({
            // Ensure it's a string so it matches <option [value]="item.awb_no">
            tracking_number: String(manifest.tracking_number ?? '').trim(),
            origin: manifest.origin,
            manifest_number: manifest.manifest_number,
            reference_number: manifest.reference_number,
            consignee_name: manifest.consignee_name,
            date: value,
            status: manifest.status,
            remarks: manifest.remarks,
            forwarding_by: manifest.forwarding_by,
            forwarding_number: manifest.forwarding_number,
            driver_name: manifest.driver_name,
            driver_contact: manifest.driver_contact,
            vehicle_number: manifest.vehicle_number,
          });
          this.syncTrackingNumberSelection();
          // Patch conditional field based on destination
          if (manifest.destination === 'Branch') {
            this.manifestForm.patchValue({
              branch: manifest.branch || ''
            });
          } else if (manifest.destination === 'Vendor') {
            this.manifestForm.patchValue({
              vendor: manifest.vendor || ''
            });
          }
        }

      });
    }

    this.getData();
    this.manifestForm.valueChanges.subscribe(() => {
      // this.matchTracking()
    })

  }

  onSubmit(): void {
    if (this.manifestForm.invalid) {
      this.manifestForm.markAllAsTouched();
      return;
    }
    const formData = this.manifestForm.getRawValue(); // Includes disabled fields
    console.log('Submitted data:', formData);
    if (formData) {
      if (this.nidds > 0) {
        console.log("update", formData, this.nidds)
        let data = {
          data: formData,
          id: this.nidds
        }
        this.service.updateForworderManifest(data).subscribe(res => {
          console.log("update", res)
          this.nidds = 0
          this.router.navigate(['manifests/manifest-to-forworder'])
        }, err => {
          console.log(err)
        })
      } else {
        console.log("save", formData)
        this.service.saveForworderManifest(formData).subscribe(res => {
          console.log("save", res)
          this.router.navigate(['manifests/manifest-to-forworder'])
        }, err => {
          console.log(err)
        })
      }
    }
  }

  onDelete() {
    if (!confirm('Are you sure, you want to delete this Manifest!')) {
      return;
    }
    if (this.nidds) {
      this.service.deleteForworderManifest(this.nidds).subscribe(res => {
        console.log(res)
        if (res.error == 0) {
          alert(res.message)
          this.router.navigate(['manifests/manifest-to-forworder'])
        } else {
          alert(res.message)
          this.router.navigate(['manifests/manifest-to-forworder'])
        }
      }, error => {
        console.log(error)
      })
    }
  }


  getSepment() {
    this.shipment.getService().subscribe((res: any) => {
      console.log(res)
      console.log("tracking_number", this.tracking_number)
      this.trackingOptions = Array.isArray(res) ? res : (Array.isArray(res?.data) ? res.data : []);
      this.syncTrackingNumberSelection();
    })
  }

  getData() {
    this.service.getForworderManifestList().subscribe(res => {
      console.log(res)
      this.data = res
    })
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
    this.manifestForm.reset();
    this.profilePic = null; // Reset profile picture
    this.router.navigate(['/manifests/manifest-to-forworder']);
  }

  onBack(): void {
    this.router.navigate(['/manifests/manifest-to-forworder']); // Navigate back to member list or previous page
  }
}

