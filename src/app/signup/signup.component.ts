// src/app/signup/signup.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';         // for ngModel
import { Router, RouterLink } from '@angular/router'; // Router to navigate after signup
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  name = '';
  email = '';
  password = '';
  confirm = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  // called when form is submitted
  submit() {
    this.error = '';

    // basic validations
    if (!this.name.trim() || !this.email.trim() || !this.password) {
      this.error = 'Please fill all required fields.';
      return;
    }
    if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters.';
      return;
    }
    if (this.password !== this.confirm) {
      this.error = 'Passwords do not match.';
      return;
    }

    try {
      this.auth.signup(this.name.trim(), this.email.trim(), this.password);
      // navigate to tasks (or wherever you want after signup)
      this.router.navigate(['/tasks']);
    } catch (err: any) {
      this.error = err.message || 'Signup failed';
    }
  }
}
