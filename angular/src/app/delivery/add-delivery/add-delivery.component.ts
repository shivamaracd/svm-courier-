import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { NgToastService } from 'ng-angular-popup';
import { ShipmentService } from 'src/app/shipment/shipment.service';
import { DeliveryService } from '../delivery.service';

@Component({
  selector: 'app-add-delivery',
  templateUrl: './add-delivery.component.html',
  styleUrls: ['./add-delivery.component.scss']
})
export class AddDeliveryComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  deliveryForm!: FormGroup;
  trackingOptions: any
  emailError: string = '';
  nidds: any
  profilePic: string | null = null;
  defaultPic: string = '../../../assets/images/image/user-profile.png';
  constructor(private toest: NgToastService, private ngxLoader: NgxUiLoaderService, private route: ActivatedRoute, private fb: FormBuilder, private shipment: ShipmentService, private router: Router, private service: DeliveryService,) {
    this.deliveryForm = this.fb.group({
      tracking_number: ['',],
      booked_on: [new Date().toISOString().split('T')[0],],
      origin: ['',],
      destination: ['',],
      consignee_name: ['',],
      shipper: ['',],
      forwarding_no: [''],
      forwarding_by: [''],
      status: ['',],
      delivery_date: [''],
      delivery_time: [''],
      received_by: [''],
      relation: [''],
      mobile_number: [''],
      landline_number: [''],
      remark: [''],
      manifest_to: [''],
      place: [''],
    });

  }
  data: any;

  ngOnInit(): void {
    this.data = this.route.snapshot.paramMap.get('id');
    console.log(this.data);
    this.service.getDeliveryDataDetails(this.data).subscribe((res) => {
      console.log('edit value', res);
      const d = res.data[0];
      if (!d) return;
      this.nidds = d.id;
      const bookedOn = d.booked_on ? new Date(d.booked_on).toISOString().split('T')[0] : '';
      const deliveryDate = d.delivery_date && d.delivery_date !== '0000-00-00' ? new Date(d.delivery_date).toISOString().split('T')[0] : '';
      const deliveryTime = d.delivery_time ? String(d.delivery_time).substring(0, 5) : ''; // HH:mm for input type="time"
      this.deliveryForm.patchValue({
        tracking_number: d.tracking_number ?? '',
        booked_on: bookedOn,
        origin: d.origin ?? '',
        destination: d.destination ?? '',
        consignee_name: d.consignee_name ?? '',
        shipper: d.shipper ?? '',
        forwarding_no: d.forwarding_no ?? '',
        forwarding_by: d.forwarding_by ?? '',
        status: d.status ?? '',
        delivery_date: deliveryDate,
        delivery_time: deliveryTime,
        received_by: d.received_by ?? '',
        relation: d.relation ?? '',
        mobile_number: d.mobile_number ?? '',
        landline_number: d.landline_number ?? '',
        remark: d.remark ?? '',
        manifest_to: d.manifest_to ?? '',
        place: d.place ?? '',
      });
      this.syncTrackingOptionForEdit();
    })

    // When user selects a tracking number, patch origin, destination, consignee_name from that shipment
    this.deliveryForm.get('tracking_number')?.valueChanges.subscribe((awb: string | number) => {
      console.log(awb)
      console.log(this.trackingOptions)
      const val = String(awb ?? '').trim();
      if (!val || !Array.isArray(this.trackingOptions)) return;
      const item = this.trackingOptions.find((o: any) => String(o?.awb_no ?? '').trim() === val);
      if (item) {
        const origin = (item.pickup_point ?? item.origin ?? item.origin_city ?? '').toString().trim();
        const destination = (item.origin_city ?? item.destinations ?? [item.state, item.country, item.pin_code].filter(Boolean).join(', ')).toString().trim();
        const consigneeName = (item.consignee_name ?? item.consignor_name ?? '').toString().trim();
        const forwarding_no = (item.forwarding_number ?? '').toString().trim();
        const forwarding_by = (item.forwarding_by ?? '').toString().trim();
        const manifest_to = (item.destination ?? '').toString().trim();
        const place = (item.branch ??  item.vendor ?? '').toString().trim();
        const status = ( item.drs_tracking_status ?? item.manifest_status ?? item.branch_status ?? '').toString().trim();
        console.log(status)
        this.deliveryForm.patchValue({
          origin,
          destination,
          consignee_name: consigneeName,
          forwarding_no,
          forwarding_by,
          manifest_to,
          place,
          status,
        }, { emitEvent: false });
      }
    });

    this.getData();
    this.getSepment();
    this.deliveryForm.valueChanges.subscribe(() => {
      this.matchTracking()
    })
  }

  matchTrack: boolean = false;
  matchTracking() {
    const oldMatch = this.trackingOptions?.find((v: any) => (v.awb_no ?? v.tracking_number) === this.deliveryForm.value.tracking_number);
    this.matchTrack = !!oldMatch;
  }

  /** Ensure current tracking_number is in trackingOptions so the select displays it (e.g. on edit). */
  syncTrackingOptionForEdit(): void {
    const tracking = String(this.deliveryForm.get('tracking_number')?.value ?? '').trim();
    if (!tracking || !Array.isArray(this.trackingOptions)) return;
    const exists = this.trackingOptions.some((o: any) => String(o?.awb_no ?? o?.tracking_number ?? '').trim() === tracking);
    if (!exists) {
      this.trackingOptions = [{ awb_no: tracking }, ...this.trackingOptions];
    }
  }

  getSepment() {
    this.shipment.getSepmentDataDetails().subscribe((res: any) => {
      console.log(res)
      this.trackingOptions = Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []);
      this.syncTrackingOptionForEdit();
    })
  }
  getData() {
    this.service.getService().subscribe(res => {
      console.log(res)
      this.data = res
    })
  }

  onTrack(data: any) {
    console.log(data.target.value)
    this.service.getDataTracking(data.target.value).subscribe(res => {
      console.log(res)
      let patchData = res.data[0]
      this.nidds = patchData.id
      let data = new Date(patchData.booking_date)
      let ndate = data.toISOString().split('T')[0]
      this.deliveryForm.patchValue({
        tracking_number: patchData.awb_no,
        booked_on: ndate,
        origin: patchData.origin,
        destination: patchData.destination,
        consignee_name: patchData.consignor_name,
        shipper: patchData.awb_no,
        forwarding_no: patchData.forwarding_by,
        forwarding_by: patchData.forwarding_number,
        branch: patchData.branch,
        vendor: patchData.vendor,
      })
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

  onSubmit() {
    console.log('Form Data:', this.deliveryForm.value);
    // if (this.deliveryForm.invalid) {
    //   this.deliveryForm.markAllAsTouched();
    //   return;
    // }
    console.log(this.nidds)
    if (this.nidds) {
      console.log("update")
      let data = {form: this.deliveryForm.value, nId : this.nidds}
      this.service.updateDeliverydata(data).subscribe(res => {
        console.log(res)
        this.router.navigate(['/delivery/delivery'])
        this.nidds = 0
      })
    } else {
      console.log("save")
      this.service.saveDeliverydata(this.deliveryForm.value).subscribe(res => {
        console.log(res)
        this.router.navigate(['/delivery/delivery'])
      })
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
    this.deliveryForm.reset();
    this.profilePic = null; // Reset profile picture
    this.router.navigate(['/delivery/delivery']);
  }

  onBack(): void {
    this.router.navigate(['/delivery/delivery']); // Navigate back to member list or previous page
  }
}


