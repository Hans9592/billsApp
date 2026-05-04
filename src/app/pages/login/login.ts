import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginError: boolean = false;
  isLoading: boolean = false;

  form: FormGroup = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  onLogin() {
    this.form.markAllAsTouched();

    if (this.form.invalid) return;

    this.isLoading = true;
    this.loginError = false;

    const { username, password } = this.form.value;

    this.authService.login(username, password).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        if (response.success) {
          this.authService.setLoggedIn();
          this.router.navigate(['/bills']);
        } else {
          this.loginError = true;
        }
      },
      error: () => {
        this.loginError = true;
        this.isLoading = false;
      },
    });
  }
}
