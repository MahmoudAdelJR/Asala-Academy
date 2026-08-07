import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private fb = inject(FormBuilder);

  readonly activeDept = signal<'general' | 'sales' | 'partnership'>('general');
  readonly isSubmitting = signal(false);
  readonly showToast = signal(false);

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit(): void {
    this.titleService.setTitle('تواصل معنا | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'تواصل مع فريق أكاديمية الأصالة للاستفسار عن البرامج التدريبية أو الشراكات المؤسسية.'
    });
  }

  setDepartment(dept: 'general' | 'sales' | 'partnership'): void {
    this.activeDept.set(dept);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    // Simulate API form submission stub
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.showToast.set(true);
      this.contactForm.reset();

      setTimeout(() => {
        this.showToast.set(false);
      }, 4000);
    }, 1200);
  }

  isFieldInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
