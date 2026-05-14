import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ManifestsService } from 'src/app/manifests/manifests.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-manifest-to-branch',
  templateUrl: './manifest-to-branch.component.html',
  styleUrls: ['./manifest-to-branch.component.scss']
})
export class ManifestToBranchComponent implements OnInit {
  public data: any[] = [];
  public selectedManifest: any = null;
  public showViewModal: boolean = false;
  public isBranch: boolean = false;

  constructor(
    private ngxLoader: NgxUiLoaderService,
    private router: Router,
    private service: ManifestsService,
    private toast: NgToastService
  ) { }

  ngOnInit(): void {
    this.loadManifests();
    console.log('Current route:', this.router.url);
    if (this.router.url === '/manifests/manifest-to-branch') {
      this.isBranch = true;
    }
  }

  loadManifests() {
    // this.ngxLoader.start();
    this.service.getManifestsToBranch().subscribe({
      next: (res:any) => {
        console.log(res);
        $('#myTable6').DataTable().clear();
        $('#myTable6').DataTable().destroy();
        this.data = res.data;
        $.getScript('/assets/table/table.js');
        // this.ngxLoader.stop();
      },
      error: (err) => {
        console.error('Error loading manifests:', err);
        $('#myTable6').DataTable().destroy();
        $('#myTable6').DataTable().clear();
        $.getScript('/assets/table/table.js');
        this.ngxLoader.stop();
      }
    });
  }

  openClientModal() {
    this.router.navigate(['manifests/add-manifest-to-branch']);
  }


  viewManifest(manifest: any) {
    this.selectedManifest = manifest;
    this.showViewModal = true;
  }

  editManifest(id: number) {
    this.router.navigate(['/manifests/edit-manifest-to-branch/' + id]);
  }

  deleteManifest(id: number) {
    if (confirm('Are you sure you want to delete this manifest?')) {
      this.service.deleteManifestBranch(id).subscribe({
        next: (res) => {
          this.toast.success({ detail: 'Manifest deleted successfully', summary: 'Success' });
          this.loadManifests();
        },
        error: (err) => {
          console.error('Error deleting manifest:', err);
          this.toast.error({ detail: 'Failed to delete manifest', summary: 'Error' });
        }
      });
    }
  }
}



