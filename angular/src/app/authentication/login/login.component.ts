import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticatonService } from '../auth.service';
import { NgToastService } from 'ng-angular-popup';
import { CookieService } from '../core/cookie.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  submitted = false;
  btn: any = "Login"
  isLoading: boolean = false;

  constructor(
    private toest: NgToastService,
    private fb: FormBuilder,
    private router: Router,
    public service: AuthenticatonService,
    private cookieService: CookieService
  ) {
    // Create login form with form controls
    this.loginForm = this.fb.group({
      username: [''],
      password: ['']
    });
  }

  ngOnInit(): void {}

  // Getter for easy access to form fields
  get f() {
    return this.loginForm.controls;
  }

  // Handle form submission
  async onSubmit() {
    this.btn = "Logging..."
    this.submitted = true;

    // If form is invalid, return
    if (this.loginForm.invalid) {
      return;
    }
    console.log('Login successful!', this.loginForm.value);
    // alert('Login Successful')
    // this.router.navigate(['/dashboard']);
    // this.router.navigate(['/view']);

    // if (this.loginForm.invalid) {
    //   // this._toast.displayAlert({ type: "error", msg: "Enter Username and Password", data: "", duration: 3000 });
    // alert('Enter Username and Password')
    //   return false;
    // } else {
      this.btn = "Logging..."
      this.service.userLogin(this.loginForm.value).subscribe( res => {
          if (res.status == 200) {
            console.log("shivam::", res)
            
            // Save user data in cookies (expires in 7 days)
            this.cookieService.setCookie('token', res.data.authkey, 7);
            this.cookieService.setCookie('username', res.data.username, 7);
            this.cookieService.setCookie('type', res.data.type, 7);
            this.cookieService.setCookie('iduser', res.data.id, 7);
            this.cookieService.setCookie('balance', res.data.balance, 7);
            this.cookieService.setCookie('plan', res.data.plan, 7);
            this.cookieService.setCookie('idparent', res.data.idparent, 7);
            this.cookieService.setCookie('idaccount', res.data.idaccount, 7);
            this.cookieService.setCookie('profile_image', res.data.profile_image, 7);
            
            // Navigate to dashboard
            this.router.navigate(['/dashboard']);
            
            // Display success message
            this.toest.success({detail:"Success Message",summary:res.message})
          } else {
            this.btn = "Login"
            alert(res.message)
          }
        },
        err => {
          this.btn = "Login"
          console.log(err)
          alert("Something Went wrong!")
        });
    }
  }

