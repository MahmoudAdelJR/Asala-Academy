import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface CertificateDetails {
  code: string;
  studentName: string;
  courseTitle: string;
  instructorName: string;
  issueDate: string;
  totalHours: number;
  grade: string;
  qrUrl: string;
}

@Component({
  selector: 'app-certificate',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './certificate.html',
  styleUrl: './certificate.scss'
})
export class CertificateComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private fb = inject(FormBuilder);

  readonly status = signal<'idle' | 'searching' | 'valid' | 'invalid'>('idle');

  readonly validCertData = signal<CertificateDetails>({
    code: 'ASL-2026-89421',
    studentName: 'عبدالله أحمد السالم',
    courseTitle: 'أساسيات إدارة المشاريع الاحترافية (PMP)',
    instructorName: 'د. خالد العمري',
    issueDate: '15 يناير 2026',
    totalHours: 40,
    grade: 'ممتاز مرتفع (A+)',
    qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ASL-2026-89421'
  });

  verifyForm: FormGroup = this.fb.group({
    code: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit(): void {
    this.titleService.setTitle('التحقق وتوثيق الشهادات | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'خدمة التوثيق الإلكتروني الرسمية للتحقق من صحة شهادات خرّيجي ومتدربي أكاديمية الأصالة.'
    });
  }

  onVerifySubmit(): void {
    if (this.verifyForm.invalid) {
      this.verifyForm.markAllAsTouched();
      return;
    }

    this.status.set('searching');
    const inputCode = this.verifyForm.value.code.trim().toUpperCase();

    setTimeout(() => {
      // Stub check: any code containing "123" or matching "ASL-2026-89421" or default valid
      if (inputCode.includes('INVALID') || inputCode === '000000') {
        this.status.set('invalid');
      } else {
        this.status.set('valid');
      }
    }, 1200);
  }

  resetSearch(): void {
    this.verifyForm.reset();
    this.status.set('idle');
  }

  isCodeInvalid(): boolean {
    const control = this.verifyForm.get('code');
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
