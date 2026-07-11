import { Component, OnInit } from '@angular/core';
import { ReportService } from '../report.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ShipmentService } from 'src/app/shipment/shipment.service';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import { ClientService } from 'src/app/client/client.service';


@Component({
  selector: 'app-status-report',
  templateUrl: './status-report.component.html',
  styleUrls: ['./status-report.component.scss']
})
export class StatusReportComponent implements OnInit {
  public data: any = []
  public trackingOptions: any = []
  public startDate: any = ''
  public endDate: any = ''
  public quickTimeFilter: any = ''
  public selectedTrackingNumber: any = ''
  predefinedRange: string = '';
  clientData : any = []
  selectedClient: string = '';

  constructor( private __clientService:ClientService,public __service: ReportService, private ngxLoader: NgxUiLoaderService, private shipment: ShipmentService) { }

  ngOnInit(): void {
    this.startDate = new Date().toISOString().split('T')[0];
    this.endDate = new Date().toISOString().split('T')[0];
    this.quickTimeFilter = ''
    this.selectedTrackingNumber = ''
    this.getSepment();
    this.getClient();
    this.applyStatusFilter();
  }

  getClient(){
    this.__clientService.getService().subscribe(res=>{
      console.log(res)
      this.clientData = res
    })
  }
  
  getSepment() {
    this.shipment.getService().subscribe(res => {
      console.log(res)
      this.trackingOptions = res
    })
  }

  applyStatusFilter() {
    const payload: any = {};

    if (this.startDate && this.endDate) {
      payload.start = this.startDate;
      payload.end = this.endDate;
    }
    if (this.selectedClient) {
      payload.client = this.selectedClient;
    }

    this.__service.getFilterStatusdata(payload).subscribe((res: any) => {
      $('#myTable4').DataTable().clear();
      $('#myTable4').DataTable().destroy();
      this.data = res.data;
      $.getScript('/assets/table/table.js');
    }, (err: any) => {
      console.log(err);
      $('#myTable4').DataTable().destroy();
      $('#myTable4').DataTable().clear();
      $.getScript('/assets/table/table.js');
    });
  }

  onClientChange(event: any) {
    this.selectedClient = event.target.value || '';
    this.applyStatusFilter();
  }

  printPage(tracking_number: any) {
    window.open(`/report/status-report/print/${tracking_number}`, '_blank');
  }

  onDateChange() {
    this.applyStatusFilter();
  }

  onPredefinedRangeChange(event: any) {
    const today = new Date();
    let start: Date;
    let end: Date = new Date();

    switch (event.target.value) {
      case 'today':
        start = end = new Date();
        break;
      case 'yesterday':
        start = end = new Date(today.setDate(today.getDate() - 1));
        break;
      case 'quarter':
        const quarterStart = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1);
        const quarterEnd = new Date(today.getFullYear(), quarterStart.getMonth() + 3, 0);
        start = quarterStart;
        end = quarterEnd;
        break;
      case 'year':
        start = new Date(today.getFullYear(), 0, 1);
        end = new Date(today.getFullYear(), 11, 31);
        break;
      default:
        return;
    }

    this.startDate = start.toISOString().split('T')[0];
    this.endDate = end.toISOString().split('T')[0];
    this.applyStatusFilter();
  }


  exportToExcel(): void {
    // Replace this.dataToExport with your actual filtered data list (array of objects)
    const data = this.data || []; // filteredData is assumed to be your table data

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const workbook: XLSX.WorkBook = {
      Sheets: { 'Status Report': worksheet },
      SheetNames: ['Status Report']
    };

    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const blob: Blob = new Blob([excelBuffer], {
      type: 'application/octet-stream'
    });

    FileSaver.saveAs(blob, `status-report-${new Date().toISOString().slice(0, 10)}.xlsx`);
  }




}
