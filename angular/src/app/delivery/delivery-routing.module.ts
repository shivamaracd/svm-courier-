import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeliveryComponent } from './delivery/delivery.component';
import { AddDeliveryComponent } from './add-delivery/add-delivery.component';
import { DeliveryImportComponent } from './delivery-import/delivery-import.component';

const routes: Routes = [
  {path:'', component:DeliveryComponent},
  {path:'delivery', component:DeliveryComponent},
  {path:'add', component:AddDeliveryComponent},
  {path:'delivery-import', component:DeliveryImportComponent},
  {path:'delivery-report', component:DeliveryComponent},
  {path:'delivery-update', component:DeliveryComponent},
  {path:'delivery-update/:id', component:AddDeliveryComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryRoutingModule { }
