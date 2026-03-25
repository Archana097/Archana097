import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  user = {
  username: '',
  password: ''
};

constructor(private router: Router) {}

register() {
  console.log(this.user);
  // call register API
}

goToLogin() {
  this.router.navigate(['/']);
}
}
