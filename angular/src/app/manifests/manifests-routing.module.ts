import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddManifestDrsComponent } from './add-manifest-drs/add-manifest-drs.component';
import { ManifestDrsComponent } from './manifest-drs/manifest-drs.component';
import { AddManifestToBranchComponent } from './add-manifest-to-branch/add-manifest-to-branch.component';
import { ManifestToBranchComponent } from './manifest-to-branch/manifest-to-branch.component';
import { ManifestToForworderComponent } from './manifest-to-forworder/manifest-to-forworder.component';
import { AddManifestToForworderComponent } from './add-manifest-to-forworder/add-manifest-to-forworder.component';

const routes: Routes = [
  //manifest to forworder
  { path: '', component: ManifestToForworderComponent },
  { path: 'manifest-to-forworder', component: ManifestToForworderComponent },
  { path: 'add-manifest-to-forworder', component: AddManifestToForworderComponent },
  { path: 'edit-manifest-to-forworder/:id', component: AddManifestToForworderComponent },

  //manifest to branch
  { path: 'manifest-to-branch', component: ManifestToBranchComponent },
  { path: 'add-manifest-to-branch', component: AddManifestToBranchComponent },
  { path: 'edit-manifest-to-branch/:id', component: AddManifestToBranchComponent },

  //manifest to drs
  { path: 'manifest-to-drs', component: ManifestDrsComponent },
  { path: 'add-manifest-to-drs', component: AddManifestDrsComponent },
  { path: 'edit-manifest-to-drs/:id', component: AddManifestDrsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ManifestsRoutingModule { }
