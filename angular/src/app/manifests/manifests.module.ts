import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ManifestsRoutingModule } from './manifests-routing.module';
import { AddManifestDrsComponent } from './add-manifest-drs/add-manifest-drs.component';
import { ManifestDrsComponent } from './manifest-drs/manifest-drs.component';
import { AddManifestToBranchComponent } from './add-manifest-to-branch/add-manifest-to-branch.component';
import { ManifestToBranchComponent } from './manifest-to-branch/manifest-to-branch.component';
import { ManifestToForworderComponent } from './manifest-to-forworder/manifest-to-forworder.component';
import { AddManifestToForworderComponent } from './add-manifest-to-forworder/add-manifest-to-forworder.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AddManifestDrsComponent,
    ManifestDrsComponent,
    AddManifestToBranchComponent,
    ManifestToBranchComponent,
    ManifestToForworderComponent,
    AddManifestToForworderComponent
  ],
  imports: [
    CommonModule,
    ManifestsRoutingModule,
    ReactiveFormsModule,
  ]
})
export class ManifestsModule { }
