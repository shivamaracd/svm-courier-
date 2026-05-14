import { Injectable } from '@angular/core';
import { AppService } from '../shared/service/AppService.class';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class ManifestsService extends AppService<any>  {

  constructor(public override http: HttpClient, private router: Router) {
    super(http);
    this.appmod = 'manifests';
  }

  public getForworderManifestList(): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'getManifestsToForworder';
    let result = super.getService();
    this.appmod = tmp;
    return result;
  }

  public saveForworderManifest(data: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'saveManifestsToForworder';
    let result = super.saveService(data);
    this.appmod = tmp;
    return result;
  }

  public getForworderManifestEditValue(id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'getManifestEditValueForworder';
    let result = super.saveService(id);
    this.appmod = tmp;
    return result;
  }
  public deleteForworderManifest(id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'deleteManifestsToForworder';
    let result = super.saveService(id);
    this.appmod = tmp;
    return result;
  }

  public updateForworderManifest(data: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'updateForworderManifest';
    let result = super.saveService(data);
    this.appmod = tmp;
    return result;
  }

  public getDrsManifest(): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'getDrsManifest';
    let result = super.getService();
    this.appmod = tmp;
    return result;
  }

  public getManifestEditValueBranch(id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'getManifestEditValueBranch';
    let result = super.saveService(id);
    this.appmod = tmp;
    return result;
  }

  public deleteManifestBranch(id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'deleteManifestBranch';
    let result = super.saveService(id);
    this.appmod = tmp;
    return result;
  }

  public getManifestsToBranch(): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'getManifestsToBranch';
    let result = super.getService();
    this.appmod = tmp;
    return result;
  }

  public updateManifestBranchData(data: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'updateManifestBranchData';
    let result = super.saveService(data);
    this.appmod = tmp;
    return result;
  }

  public saveManifestsToBranch(data: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'saveManifestsToBranch';
    let result = super.saveService(data);
    this.appmod = tmp;
    return result;
  }

  public getDRSManifestEditValue(id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'getDRSManifestEditValue';
    let result = super.saveService(id);
    this.appmod = tmp;
    return result;
  }

  public deleteDRSData(id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'deleteDRSData';
    let result = super.saveService(id);
    this.appmod = tmp;
    return result;
  }

  public saveDRSDatamanifest(data: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'saveDRSDatamanifest';
    let result = super.saveService(data);
    this.appmod = tmp;
    return result;
  }

  public updateDRSDatamanifest(data: any, id: any): Observable<any> {
    let tmp = this.appmod;
    this.appmod = 'updateDRSDatamanifest';
    let result = super.saveService(data, id);
    this.appmod = tmp;
    return result;
  }


}
