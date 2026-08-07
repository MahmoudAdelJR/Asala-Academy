import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class ProfileComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private fb = inject(FormBuilder);

  readonly activeTab = signal<'personal' | 'security' | 'notifications'>('personal');
  readonly isSubmitting = signal(false);
  readonly showToast = signal(false);
  readonly toastMsg = signal('');
  readonly avatarUrl = signal('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80');

  personalForm: FormGroup = this.fb.group({
    fullName: ['عبدالله أحمد', [Validators.required, Validators.minLength(3)]],
    email: ['abdullah@example.com', [Validators.required, Validators.email]],
    phone: ['0501234567', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    bio: ['متدرب شغوف بتطوير مهاراتي الإدارية والقيادية.']
  });

  securityForm: FormGroup = this.fb.group({
    currentPassword: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  });

  notificationsForm: FormGroup = this.fb.group({
    emailNotifs: [true],
    courseUpdates: [true],
    promotions: [false]
  });

  ngOnInit(): void {
    this.titleService.setTitle('إعدادات الحساب | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'robots',
      content: 'noindex, follow'
    });
  }

  setTab(tab: 'personal' | 'security' | 'notifications'): void {
    this.activeTab.set(tab);
  }

  onAvatarChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          this.avatarUrl.set(e.target.result as string);
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  onPersonalSubmit(): void {
    if (this.personalForm.invalid) {
      this.personalForm.markAllAsTouched();
      return;
    }
    this.saveSettings('تم تحديث البيانات الشخصية بنجاح!');
  }

  onSecuritySubmit(): void {
    if (this.securityForm.invalid) {
      this.securityForm.markAllAsTouched();
      return;
    }
    if (this.securityForm.value.newPassword !== this.securityForm.value.confirmPassword) {
      alert('كلمة المرور الجديدة غير متطابقة مع التأكيد');
      return;
    }
    this.saveSettings('تم تغيير كلمة المرور بنجاح!');
    this.securityForm.reset();
  }

  onNotificationsSubmit(): void {
    this.saveSettings('تم تحديث تفضيلات الإشعارات بنجاح!');
  }

  private saveSettings(msg: string): void {
    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.toastMsg.set(msg);
      this.showToast.set(true);

      setTimeout(() => {
        this.showToast.set(false);
      }, 3500);
    }, 1000);
  }
}

