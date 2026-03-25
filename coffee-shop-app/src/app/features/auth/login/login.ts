import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Auth } from '../auth';
import { Route, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl:'./login.html',
  styleUrls: ['./login.css'],
})

export class Login {
loginForm!: FormGroup;
constructor(private http: HttpClient,private router :Router ,private authservice:Auth,private fb: FormBuilder) {}

ngOnInit() {
  this.loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
}
loginData = {
  username: '',
  password: ''
};

  login() {
     console.log(this.loginData);
  this.authservice.login(this.loginForm.value).subscribe(res => {
    this.authservice.saveToken(res.token);
    this.router.navigate(['/menu']);
  });
}
 onSubmit() {
    console.log(this.loginForm.value);
  }
  


goToRegister() {
  this.router.navigate(['/auth']);
}
}
