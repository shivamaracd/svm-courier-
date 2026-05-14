import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberComponent } from './member/member.component';
import { AddMemberComponent } from './add-member/add-member.component';
import { TemplateComponent } from './template/template.component';

const routes: Routes = [
  {path:'', component:MemberComponent},
  {path:'team', component:MemberComponent},
  {path:'add', component:AddMemberComponent},
  {path:'edit/:id', component:AddMemberComponent},
  {path:'menu', component:TemplateComponent},
  {path:'menu/:id', component:TemplateComponent},
  {path:'user', component:MemberComponent},
  {path:'branch-user', component:MemberComponent}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TeamMemberRoutingModule { }
