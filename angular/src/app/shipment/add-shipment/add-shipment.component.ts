import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { NgToastService } from 'ng-angular-popup';
import { ShipmentService } from '../shipment.service';
import { ClientService } from 'src/app/client/client.service';

@Component({
  selector: 'app-add-shipment',
  templateUrl: './add-shipment.component.html',
  styleUrls: ['./add-shipment.component.scss']
})
export class AddShipmentComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  shipmentForm!: FormGroup;
  emailError: string = '';
  profilePic: string | null = null;
  defaultPic: string = '../../../assets/images/image/user-profile.png';
  clientData: any
  finalResult: number = 0;
  isAutoGenerate: boolean = false;
  Math = Math; // Expose Math object to template
  constructor(private toest: NgToastService, private ngxLoader: NgxUiLoaderService, private route: ActivatedRoute, private fb: FormBuilder, private router: Router, private service: ShipmentService, private clientService: ClientService
  ) {
    this.clientService.getService().subscribe(res => {
      console.log(res)
      this.clientData = res
    })

    this.shipmentForm = this.fb.group({
      awb_no: [''],
      ref_no: [''],
      booking_date: [new Date().toISOString().split('T')[0]],
      client: [''],
      billing_service: [''],
      indent_no: [''],
      pickup_point: [''],
      consignor_name: [''],
      company_name: [''],
      origin_city: [''],
      state: [''],
      country: [''],
      pin_code: [''],
      mobile_no: [''],
      alt_mobile_no: [''],
      email_id: [''],
      gstin: [''],
      aadhaar_no: [''],
      warehousing_receipt_no: [''],
      challan_no: [''],
      delivery_no: [''],
      po_no: [''],
      volumetric_weight: [false],
      pkgs: [''],
      actual_weight: [''],
      weight_unit: ['KG'],
      length: [''],
      width: [''],
      height: [''],
      divisor: [1],
      remark: ['Yes'],
      final_volumetric_weight: [],
      type: ['']
    });

  }

  calculate(): void {
    const length = +this.shipmentForm.value.length || 0;
    const width = +this.shipmentForm.value.width || 0;
    const height = +this.shipmentForm.value.height || 0;
    const divisor = +this.shipmentForm.value.divisor || 1;

    const total = length * width * height; // or use length * width * height if you want volume
    console.log("total", total)
    this.finalResult = divisor ? total / divisor : 0;
    this.shipmentForm.value.final_volumetric_weight = this.finalResult
  }
  data: any;
  idds: any;
  chargeableWeight: number = 0;
  ngOnInit(): void {
    // When user selects a client, patch Origin (pickup_point) with that client's city
    this.shipmentForm.get('client')?.valueChanges.subscribe((clientName: string) => {
      const name = String(clientName ?? '').trim();
      if (!name || !Array.isArray(this.clientData)) return;
      const client = this.clientData.find((c: any) => String(c?.client_name ?? '').trim() === name);
      if (client?.city != null && client.city !== '') {
        this.shipmentForm.patchValue({ pickup_point: client.city }, { emitEvent: false });
      }
    });

    this.data = this.route.snapshot.paramMap.get('id');
    console.log("value", this.data)
    if (this.data) {
      this.service.getShipemntdata(this.data).subscribe((res: any) => {
        console.log('edit value', res);
        this.idds = res.data[0].id;
        this.finalResult = res.data[0].final_volumetric_weight;
        this.chargeableWeight = res.data[0].chargeable_weight;
        this.shipmentForm.patchValue({
          type: res.data[0].type,
          awb_no: res.data[0].awb_no,
          booking_date: res.data[0].booking_date,
          client: res.data[0].client,
          billing_service: res.data[0].billing_service,
          indent_no: res.data[0].indent_no,
          pickup_point: res.data[0].pickup_point,
          consignor_name: res.data[0].consignor_name,
          company_name: res.data[0].company_name,
          origin_city: res.data[0].origin_city,
          state: res.data[0].state,
          country: res.data[0].country,
          pin_code: res.data[0].pin_code,
          mobile_no: res.data[0].mobile_no,
          alt_mobile_no: res.data[0].alt_mobile_no,
          email_id: res.data[0].email_id,
          gstin: res.data[0].gstin,
          aadhaar_no: res.data[0].aadhaar_no,
          warehousing_receipt_no: res.data[0].warehousing_receipt_no,
          challan_no: res.data[0].challan_no,
          delivery_no: res.data[0].delivery_no,
          po_no: res.data[0].po_no,
          ref_no: res.data[0].ref_no,
          remark: res.data[0].remark,
          actual_weight: res.data[0].actual_weight,
          length: res.data[0].length,
          width: res.data[0].width,
          height: res.data[0].height,
          volumetric_weight: res.data[0].volumetric_weight,
          weight_unit: res.data[0].weight_unit,
          divisor: res.data[0].divisor,
          pkgs: res.data[0].pkgs
        });
      });
    }

    this.getData();
    // this.shipmentForm.valueChanges.subscribe(() => {
    //   this.matchTrack();
    // });
  }
  // trackinMatch: boolean = false
  // matchTrack() {
  //   const oldTrack = this.data.find((v: any) => v.tracking_number === this.shipmentForm.value.tracking_number)
  //   console.log(oldTrack)
  //   this.trackinMatch = oldTrack
  // }


  getData() {
    this.service.getService().subscribe(res => {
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

  onDelete() {
    if (!confirm('Are you sure, you want to delete this Shipment!')) {
      return;
    }
    if (this.idds) {
      this.service.deleteService(this.idds).subscribe(res => {
        if (res.error == 0) {
          alert(res.message)
          this.router.navigate(['shipment/shipment']);
        } else {
          alert(res.message)
          this.router.navigate(['shipment/shipment']);
        }
      }, error => {
        console.log(error)
      })
    }
  }
  onSubmit() {
    console.log('Form Data:', this.shipmentForm.value);

    // Mark all fields as touched to show validation messages
    this.validateAllFormFields(this.shipmentForm);

    if (this.shipmentForm.valid) {
      if (this.idds) {
        // Edit mode
        console.log('edit', this.idds, this.shipmentForm.value);
        let value = { id: this.idds, data: this.shipmentForm.value };
        this.ngxLoader.start();
        this.service.updateShipment(value).subscribe({
          next: (res: any) => {
            console.log(res);
            this.toest.success({
              detail: res.message,
              summary: 'Updated Successfully',
            });
            this.router.navigate(['shipment/shipment']);
            this.ngxLoader.stop();
            this.idds = null;
          },
          error: (err) => {
            console.error(err);
            this.toest.error({
              detail: 'Failed to update shipment',
              summary: 'Error'
            });
            this.ngxLoader.stop();
          }
        });
      } else {
        // Create mode
        // let dubicateTrack = this.data.find((v: any) => v.tracking_number === this.shipmentForm.value.tracking_number);
        // console.log(dubicateTrack);
        // if (dubicateTrack == undefined) {
        //   console.log(this.shipmentForm.value);
        //   this.ngxLoader.start();
        this.service.saveShipment(this.shipmentForm.value).subscribe({
          next: (res) => {
            this.ngxLoader.stop();
            console.log(res);
            this.toest.success({
              detail: res.message,
              summary: 'Saved Successfully',
            });
            this.router.navigate(['shipment/shipment']);
          },
          error: (err) => {
            console.error(err);
            if (err.error.message == 'Duplicate Record') {
              this.toest.error({
                detail: 'Tracking Number/AWB Already exists',
              });
            } else {
              this.toest.error({
                detail: 'Failed to save shipment',
                summary: 'Error'
              });
            }
          }
        });
        // } else {
        //   this.toest.error({
        //     detail: "Tracking Number already exists",
        //     summary: 'Validation Error'
        //   });
        // }
      }
    } else {
      this.toest.error({
        detail: "Please fill all required fields correctly",
        summary: 'Validation Error'
      });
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
    this.shipmentForm.reset();
    this.profilePic = null; // Reset profile picture
    this.router.navigate(['/shipment/shipment']);
  }

  onBack(): void {
    this.router.navigate(['/shipment/shipment']); // Navigate back to member list or previous page
  }

  onAutoGenerateChange(event: any) {
    if (event.target.checked) {
      // Get today's date in YYMMDD format
      const today = new Date();
      const year = today.getFullYear().toString().slice(-2);
      const month = (today.getMonth() + 1).toString().padStart(2, '0');
      const day = today.getDate().toString().padStart(2, '0');
      const datePrefix = `${year}${month}${day}`;

      // Generate a random 4-digit number
      const randomNum = Math.floor(1000 + Math.random() * 9000);

      // Create the AWB number
      const newAwbNumber = `TR${datePrefix}${randomNum}`;

      // Update the form
      this.shipmentForm.patchValue({
        awb_no: newAwbNumber
      });
    } else {
      // Clear the AWB number when unchecked
      this.shipmentForm.patchValue({
        awb_no: ''
      });
    }
  }


}
