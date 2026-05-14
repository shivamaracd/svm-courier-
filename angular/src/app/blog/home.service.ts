import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppService } from '../shared/service/AppService.class';

@Injectable({
  providedIn: 'root'
})
export class HomeService extends AppService<any> {

  constructor(protected override http:HttpClient) {
    super(http)
    this.appmod = 'track'
  }

  public trackShipment(data: any): Observable<any> {
    return this.http.post<any>(environment.SERVER + "track", data)
  }

 
}
