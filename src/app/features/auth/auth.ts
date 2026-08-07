import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './auth.html',
  styleUrl: './auth.scss'
})
export class AuthComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private fb = inject(FormBuilder);

  readonly currentView = signal<'login' | 'register' | 'forgot'>('login');
  readonly showPassword = signal(false);
  readonly isSubmitting = signal(false);
  readonly showSuccessToast = signal(false);
  readonly toastMessage = signal<string>('');

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false]
  });

  registerForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    termsAccepted: [true, [Validators.requiredTrue]]
  });

  forgotForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit(): void {
    this.titleService.setTitle('تسجيل الدخول وإمكانية إنشاء حساب | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'robots',
      content: 'noindex, follow'
    });
  }

  setView(view: 'login' | 'register' | 'forgot'): void {
    this.currentView.set(view);
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(v => !v);
  }

  onLoginSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.toastMessage.set('تم تسجيل الدخول بنجاح! جاري توجيهك...');
      this.showSuccessToast.set(true);

      setTimeout(() => {
        this.showSuccessToast.set(false);
      }, 3500);
    }, 1200);
  }

  onRegisterSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.toastMessage.set('تم إنشاء حسابك بنجاح! أهلاً بك في أكاديمية الأصالة.');
      this.showSuccessToast.set(true);
      this.registerForm.reset();

      setTimeout(() => {
        this.showSuccessToast.set(false);
        this.setView('login');
      }, 3500);
    }, 1200);
  }

  onForgotSubmit(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.toastMessage.set('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.');
      this.showSuccessToast.set(true);
      this.forgotForm.reset();

      setTimeout(() => {
        this.showSuccessToast.set(false);
        this.setView('login');
      }, 3500);
    }, 1200);
  }

  isLoginFieldInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  isRegisterFieldInvalid(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  isForgotFieldInvalid(field: string): boolean {
    const control = this.forgotForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
