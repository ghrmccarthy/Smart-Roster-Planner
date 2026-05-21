import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  user = {
    email: '',
    password: '',
    role: 'Participant'
  };
  message: string = '';

  constructor(private authService: AuthService) { }

  onRegister() {
    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.message = 'Registration successful!';
        console.log(res);
      },
      error: (err) => {
        this.message = `Registration failed: ${err.error.message}`;
        console.error(err);
      }
    });
  }
}
