import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  };
  message: string = '';

  constructor(private authService: AuthService) { }

  onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        this.message = 'Login successful!';
        console.log(res);
        // Store token or user info, redirect
      },
      error: (err) => {
        this.message = `Login failed: ${err.error.message}`;
        console.error(err);
      }
    });
  }
}
