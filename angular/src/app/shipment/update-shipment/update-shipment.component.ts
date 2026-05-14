import { Component, OnInit } from '@angular/core';
import { ShipmentService } from '../shipment.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-shipment',
  templateUrl: './update-shipment.component.html',
  styleUrls: ['./update-shipment.component.scss']
})
export class UpdateShipmentComponent implements OnInit {
  trackingNumber: string = '';
  data: any[] = [];
  constructor( private service: ShipmentService, private router: Router) { }

  ngOnInit(): void {
    this.service.getService().subscribe(res => {
      console.log(res)
      $('#campainPassbookTable').DataTable().clear();
      $('#campainPassbookTable').DataTable().destroy();
      this.data = res;
      $.getScript('/assets/table/table.js');
    }, err => {
      console.log(err)
      $('#campainPassbookTable').DataTable().destroy();
      $('#campainPassbookTable').DataTable().clear();
      $.getScript('/assets/table/table.js');
    })
  }


  searchByTracking() {
    console.log(this.trackingNumber);
    let data = this.data.find((item: any) => item.awb_no == this.trackingNumber);
    console.log(data);
    this.router.navigate(['/shipment/edit/' + data.id]);
    if(data){
      this.data = [data];
    }else{
      alert('Tracking Number not found');
    }
  }

}
