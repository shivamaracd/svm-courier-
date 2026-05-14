import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ManifestsService } from 'src/app/manifests/manifests.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-manifest-to-forworder',
  templateUrl: './manifest-to-forworder.component.html',
  styleUrls: ['./manifest-to-forworder.component.scss']
})
export class ManifestToForworderComponent implements OnInit {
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
    this.loadManifeststoforworder();
    console.log('Current route:', this.router.url);
    if (this.router.url === '/manifest/manifest-branch') {
      this.isBranch = true;
    }

  }

  loadManifeststoforworder() {
    // this.ngxLoader.start();
    this.service.getForworderManifestList().subscribe({
      next: (res) => {
        console.log(res);

        const tableId = '#myTable1';
        try {
          const isDataTable = ($ as any)?.fn?.dataTable?.isDataTable?.(tableId);
          if (isDataTable) {
            $(tableId).DataTable().clear();
            $(tableId).DataTable().destroy();
          }
        } catch {
          // ignore datatable teardown errors
        }

        const list =
          Array.isArray(res) ? res :
            Array.isArray((res as any)?.data) ? (res as any).data :
              Array.isArray((res as any)?.result) ? (res as any).result :
                Array.isArray((res as any)?.response) ? (res as any).response :
                  [];

        this.data = list;
        $.getScript('/assets/table/table.js');
        // this.ngxLoader.stop();
      },
      error: (err) => {
        console.error('Error loading manifests:', err);
        const tableId = '#myTable1';
        try {
          const isDataTable = ($ as any)?.fn?.dataTable?.isDataTable?.(tableId);
          if (isDataTable) {
            $(tableId).DataTable().clear();
            $(tableId).DataTable().destroy();
          }
        } catch {
          // ignore datatable teardown errors
        }

        this.data = [];
        $.getScript('/assets/table/table.js');
        // this.ngxLoader.stop();
      }
    });
  }

  openClientModal() {
    if (this.isBranch) {
      this.router.navigate(['manifests/add-manifest-to-forworder']);
    } else {
      this.router.navigate(['manifests/add-manifest-to-forworder']);
    }
  }

  onDelete(id: any) {
    if (!confirm('Are you sure, you want to delete this Client!')) {
      return;
    }
    if (id) {
      this.service.deleteForworderManifest(id).subscribe(res => {
        if (res.error == 0) {
          this.loadManifeststoforworder();
        } else {
          this.loadManifeststoforworder();
        }
      }, error => {
        console.log(error);
      });
    }
  }


  editManifest(id: number) {
    this.router.navigate(['/manifests/edit-manifest-to-forworder/' + id]);
  }

  deleteManifest(id: number) {
    if (confirm('Are you sure you want to delete this manifest?')) {
      this.service.deleteForworderManifest(id).subscribe({
        next: (res) => {
          this.toast.success({ detail: 'Manifest deleted successfully', summary: 'Success' });
          this.loadManifeststoforworder();
        },
        error: (err) => {
          console.error('Error deleting manifest:', err);
          this.toast.error({ detail: 'Failed to delete manifest', summary: 'Error' });
        }
      });
    }
  }
}


