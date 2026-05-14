import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuItem } from '../views/layout/sidebar/menu.model';
import { environment } from '../../environments/environment';
import { AppService } from '../shared/service/AppService.class';


@Injectable({
    providedIn: 'root'
})
export class MenuService extends AppService<any> {
    constructor(http: HttpClient) {
        super(http)
        this.appmod = 'menu'
    }

    //   getUserMenu(userId: string): Observable<MenuItem[]> {
    //     return this.http.get<MenuItem[]>(`${environment.SERVER}/menu/user/${userId}`);
    //   }
    getUserMenu(userId: any): Observable<any> {
        let tmp = this.appmod;
        this.appmod = 'getMenu';
        let result = super.saveService({ userId });
        this.appmod = tmp;
        return result;
    }
}
