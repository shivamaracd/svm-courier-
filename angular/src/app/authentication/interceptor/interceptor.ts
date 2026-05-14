import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CookieService } from '../core/cookie.service';

@Injectable()
export class JwtInterceptor  {

    constructor(private cookieService: CookieService) {}

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // Get token from cookies instead of sessionStorage
        const loginData = this.cookieService.getCookie("token");
        if(loginData) {
            request = request.clone({
                setHeaders: {
                    Authorization: `${loginData}`
                }
            })
        }
        return next.handle(request)
    }
}