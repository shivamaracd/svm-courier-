import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CanActivate, RouterStateSnapshot, ActivatedRouteSnapshot, Route } from '@angular/router';
import { Router } from '@angular/router';
import { CookieService } from '../cookie.service';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private router: Router, private http: HttpClient, private cookieService: CookieService) {}

  // canActivate(
  //   route: ActivatedRouteSnapshot,
  //   state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
  //   return true;
  // }


  canActivate() {
    const token = this.cookieService.getCookie('token');
    if(token) {
      console.log("auth token", token)
      return true;
    }

    this.router.navigate(['/auth']);
    return false;
  }


  // canLoad(route: Route): boolean {
  //    let shouldLoadUsersModule = 0;
  //   if (shouldLoadUsersModule == 0) {
  //     return true; // Allow loading the module
  //   } else {
  //     // Redirect to a different route or show an error message
  //     this.router.navigate(['/dashboard']); // Redirect to dashboard or any other route
  //     return false; // Prevent loading the module
  //   }
  // }
}
