import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ReportService } from '../report.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-deliveries',
  templateUrl: './deliveries.component.html',
  styleUrls: ['./deliveries.component.scss']
})
export class DeliveriesComponent implements OnInit {
  public onSearchForm: FormGroup;
  public data: any = null;
  public hasSearched: boolean = false;
  public notFoundMessage: string = '';

  constructor(
    private ngxLoader: NgxUiLoaderService,
    private router: Router,
    private service: ReportService,
    private fb: FormBuilder
  ) {
    this.onSearchForm = this.fb.group({
      trackingNumber: ['', Validators.required],
      forwardingNumber: ['']
    });
  }

  ngOnInit(): void {}

  get displayNull(): boolean {
    return !!this.data;
  }

  onSubmit() {
    const trackingNumber = String(this.onSearchForm.value.trackingNumber || '').trim();
    this.hasSearched = true;
    this.data = null;
    this.notFoundMessage = '';

    if (!trackingNumber) {
      this.notFoundMessage = 'Please enter a tracking number.';
      return;
    }

    this.ngxLoader.start();
    this.service.saveSearch({ trackingNumber }).subscribe((res: any) => {
      this.ngxLoader.stop();
      const rows = Array.isArray(res?.data) ? res.data : [];
      if ((res?.status === 200 || res?.status === 1) && rows.length > 0) {
        this.data = rows[0];
        this.notFoundMessage = '';
      } else {
        this.data = null;
        this.notFoundMessage = res?.message || 'No tracking information found. Please check the tracking number and try again.';
      }
    }, (err) => {
      this.ngxLoader.stop();
      this.data = null;
      this.notFoundMessage = 'Unable to fetch tracking details. Please try again.';
      console.log(err);
    });
  }

  printReceipt() {
    if (!this.data) {
      this.notFoundMessage = 'Search a tracking number before printing.';
      return;
    }

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const content = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>RV Courier Receipt</title>
      <style>
        * { box-sizing: border-box; }
        body { font-family: Arial, sans-serif; padding: 20px; }
        .container { border: 2px solid #000080; display: flex; width: 100%; }
        .left { width: 70%; border-right: 2px solid #000080; padding: 0px; }
        .right { width: 30%; padding: 0px; }
      </style>
    </head>
    <body>
       <div class="container">
    <div class="left">
      <div style="width: 100%; display: flex; border: 1px solid #000; font-family: Arial, sans-serif; font-size: 14px;">
        <div style="width: 50%; border-right: 1px solid #000; padding: 0px;">
          <div style="display: flex; align-items: center; border-bottom: 1px solid #000; padding: 18px;">
            <img src="../../../assets/images/image/logo.png" alt="Logo" style="width: 96px; height: 54px; margin-right: 10px;">
            <div style="flex: 1;">
              <div style="font-size: 23px; font-weight: bold;">RV COURIER & LOGISTICS</div>
              <div style="font-size: 12px;">
                Office No. 301/1, Sec-37, Khandsa Dhani, Anjna Colony<br>
                Gurugram, Haryana 122006<br>
                <strong>(Domestic & International)</strong> | <strong>Contact us: +91 9654162328</strong><br>
                Email: rvcourierlogistics@gmail.com
              </div>
            </div>
          </div>
          <div style="border-bottom: 1px solid #000; padding: 10px; height: 130px;">
            <strong>Consignor Details:</strong><br><br>&nbsp;&nbsp;
                ${this.data.consignee_name || ''}<br>
          </div>
          <div style="display: flex; border-top: 1px solid #000; border-bottom: 1px solid #000; height: 70px;">
            <div style="flex: 3; display: flex; align-items: center; border-right: 1px solid #000;">
                  <div style="padding: 10px;">
                    <strong>Mode(✓)</strong> &nbsp;
                    <label style="margin-right: 15px;">Surface <input type="checkbox" ${this.data.service_type === 'Surface' ? 'checked' : ''}></label>
                    <label style="margin-right: 15px;">Air Cargo <input type="checkbox" ${this.data.service_type === 'Air' ? 'checked' : ''}></label>
                    <label>Express <input type="checkbox" ${this.data.service_type === 'Express' ? 'checked' : ''}></label>
                  </div>
            </div>
            <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
              <strong>Weight - <br>&nbsp;${this.data.volumetric_weight || this.data.actual_weight || ''} kg</strong>
            </div>
          </div>
        </div>
        <div style="width: 50%; padding: 0px;">
          <div style="display: flex; border-bottom: 1px solid #000; padding: 0px;">
            <div style="width: 50%; text-align: center; padding: 18px; border-right: 1px solid #000;">
              <strong>AWB No.</strong><br>${this.data.tracking_number || ''}
            </div>
            <div style="width: 50%; padding: 18px; text-align: center;">
              <strong>Destination</strong><br>${this.data.destination || this.data.consignee_city || ''}
            </div>
          </div>
          <div style="padding: 10px; height: 105px;">
            <strong>Consignee Details:</strong><br>
                ${this.data.consignee_name || ''},
                ${this.data.consignee_address || ''},
                ${this.data.consignee_city || ''}, ${this.data.consignee_state || ''},
                ${this.data.consignee_country || ''} - ${this.data.consignee_pin_code || ''}<br>
                Phone: ${this.data.consignee_mobile || ''}<br>
                Email: ${this.data.consignee_email || ''}
          </div>
          <div style="padding: 10px; border-bottom: 1px solid #000;">
            <strong>Mobile No.</strong> ${this.data.consignee_mobile || ''}
          </div>
          <div style="display: flex; border-bottom: 1px solid #000;">
            <div style="width: 30%; padding: 10px; border-right: 1px solid #000;"><strong>Amount</strong></div>
            <div style="width: 70%; padding: 10px; text-align: center;">
              <strong>Sender's Signature & Seal</strong>
            </div>
          </div>
        </div>
      </div>
      <div style="background-color: #1e2a91; color: white; text-align: center; padding: 10px; font-size: 20px; font-weight: bold;">
        FOR YOUR PERSONAL AND VALUABLE ITEMS, USE OUR EXPRESS SERVICE
      </div>
    </div>
    <div class="right">
      <div style="display:flex; width:100%; height:100%;">
        <div style="width:70%; padding:0px; border:1px solid #ccc;">
          <table style="width:100%; border-collapse:collapse;">
            <tr>
              <th colspan="2" style="border:1px solid #000; padding:35px; text-align:center;">
                Date -<br><br>${this.data.booking_date ? new Date(this.data.booking_date).toLocaleDateString() : ''}
              </th>
            </tr>
            <tr>
              <td colspan="2" style="border:1px solid #000; padding:20px;">
                Forwarding No.<br><br>${this.data.forwarding_number || ''}
              </td>
            </tr>
            <tr>
              <th style="border:1px solid #000; padding:8px;">ORIGIN</th>
              <th style="border:1px solid #000; padding:8px;">DESTINATION</th>
            </tr>
            <tr>
              <td style="border:1px solid #000; padding:20px;">${this.data.origin || ''}</td>
              <td style="border:1px solid #000; padding:20px;">${this.data.destination || ''}</td>
            </tr>
            <tr>
              <td style="border:1px solid #000; padding:8px;">Type</td>
              <td style="border:1px solid #000; padding:8px;">${this.data.type || ''}</td>
            </tr>
            <tr>
              <td style="border:1px solid #000; padding:8px;">WEIGHT</td>
              <td style="border:1px solid #000; padding:8px;">${this.data.volumetric_weight || this.data.actual_weight || ''} Kg</td>
            </tr>
          </table>
        </div>
        <div style="width:30%; background-color:#1e2a91;"></div>
      </div>
    </div>
  </div>
    </body>
    </html>
    `;

    printWindow.document.write(content);
    printWindow.document.close();
  }

  printPage() {
    window.print();
  }

  downloadPDF() {
    const receiptElement = document.getElementById('receipt');
    if (receiptElement) {
      html2canvas(receiptElement, {
        scale: 2,
        logging: false,
        useCORS: true
      }).then(canvas => {
        const imgWidth = 208;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const contentDataURL = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        pdf.addImage(contentDataURL, 'PNG', 0, 0, imgWidth, imgHeight);
        pdf.save(`RV_Courier_Receipt_${this.data?.tracking_number || 'receipt'}.pdf`);
      });
    }
  }
}
