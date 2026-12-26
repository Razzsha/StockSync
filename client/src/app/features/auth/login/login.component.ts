import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AlertifyService } from '../../../shared/services/alertify.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loading = false;
  showPassword = false;
  features = ['Secure Authentication', 'Real-time Analytics', 'Seamless Integration'];
  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    remember: [false]
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private alert: AlertifyService
  ) {}

  contactAdmin(): void {
    this.alert.showInfo('Please contact your system administrator.');
  }

  submit(): void {
    if (this.form.invalid) {
      Object.values(this.form.controls).forEach(c => {
        c.markAsDirty();
        c.updateValueAndValidity();
      });
      return;
    }

    this.loading = true;
    const { username, password, remember } = this.form.getRawValue();
    this.auth.login({ username, password }).subscribe({
      next: res => {
        this.auth.saveSession(res, remember);
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        this.loading = false;
        this.alert.showError(err.status === 401
          ? 'Wrong username or password'
          : 'Cannot reach the server. Check that the API is running.');
      }
    });
  }
}
