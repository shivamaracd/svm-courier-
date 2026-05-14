import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BranchComponent } from './branch/branch.component';
import { AddBranchComponent } from './add-branch/add-branch.component';
import { TemplateComponent } from '../team-member/template/template.component';


const routes: Routes = [
  {
    path: 'branch',
    component: BranchComponent
  },
  {
    path: 'add-branch',
    component: AddBranchComponent
  },
  {
    path: 'branch/:id',
    component: AddBranchComponent
  },
  {
    path: 'menu/:id',
    component: TemplateComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BranchRoutingModule { }
