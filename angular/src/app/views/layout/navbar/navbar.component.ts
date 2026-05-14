import { Component, OnInit, ViewChild, ElementRef, Inject, Renderer2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
// import { ProfileService } from 'src/app/service/view.service';
import { AuthService } from '../../pages/auth/auth.service';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpRequest } from '@angular/common/http';
import { UserprofileService } from 'src/app/profile/userprofile.service';
import { CookieService } from 'src/app/authentication/core/cookie.service';
// import { ToasterService } from 'src/app/service/toaster.service';
// import { UserprofileService } from 'src/app/userprofile/userprofile.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  public iduser:any;
  public token:any;
  public currentName: any;
  public currentemail: any;
  public currentLastname: any;
  public target: string = environment.SERVER
  public tempTemp:any = [];
  profileimage: any = [];
  public type: any;
  public username: any;
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private router: Router,
    protected fb: FormBuilder,
    public auth: AuthService,
    public _http: HttpClient,
    private profileSer: UserprofileService,
    private cookieService: CookieService
  ) {
    // Get user data from cookies
    this.iduser = this.cookieService.getCookie("iduser");
    this.token = this.cookieService.getCookie("token");
    this.type = this.cookieService.getCookie("type");
    this.username = this.cookieService.getCookie("username");
  }
  ngOnInit() {
    this.refreshprofile()
   this.profileSer.tempProfile.subscribe(data=>{
    this.tempTemp = data;
   })

  }

  public refreshprofile() {
    this.profileSer.getService().subscribe((res) => {
      this.profileimage =
        res[0].profile_image != null
          ? res[0].profile_image
          : 'user-profile.png';
      console.log(this.profileimage, 'called')
      this.profileSer.tempProfile.next(this.profileimage);
      
    });
  }

  /**
   * Sidebar toggle on hamburger button click
   */
  public toggleSidebar(e: Event) {
    e.preventDefault();
    this.document.body.classList.toggle('sidebar-open');
  }

  /**
   * Logout
   */
  public onLogout(e: any) {
    e.preventDefault();
    localStorage.removeItem('isLoggedin');
    if (!localStorage.getItem('isLoggedin')) {
      this.auth.logout(JSON.stringify({'authkey':this.token})).subscribe(
        res => {
          localStorage.clear();
          sessionStorage.clear();
          // Clear all authentication cookies
          this.cookieService.deleteCookie('token');
          this.cookieService.deleteCookie('username');
          this.cookieService.deleteCookie('type');
          this.cookieService.deleteCookie('iduser');
          this.cookieService.deleteCookie('balance');
          this.cookieService.deleteCookie('plan');
          this.cookieService.deleteCookie('idparent');
          this.cookieService.deleteCookie('idaccount');
          this.cookieService.deleteCookie('profile_image');
          this.router.navigate(['/auth/login']);
          // this._toast.displaySuccess(res.message)
        },
        err => {
          alert(err.message)
        }
      )
      // this.router.navigate(['/auth/login']);
    }
  }

  public routeProfile(){
    console.log("routeProfile");
    this.router.navigate(['/profile'])
  }
}
