import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface B2bBenefit {
  icon: string;
  title: string;
  desc: string;
}

export interface B2bPackage {
  title: string;
  target: string;
  features: string[];
  isPopular?: boolean;
}

@Component({
  selector: 'app-b2b',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './b2b.html',
  styleUrl: './b2b.scss'
})
export class B2bComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private fb = inject(FormBuilder);

  readonly isSubmitting = signal(false);
  readonly showToast = signal(false);

  readonly benefits: B2bBenefit[] = [
    {
      icon: 'fas fa-sliders-h',
      title: 'حقائب تدريبية مخصصة',
      desc: 'نصمم البرامج والدبلومات التدريبية لتناسب أهداف مؤسستك وتحديات قطاع أعمالكم بدقة.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'تقارير أداء متابعة الموظفين',
      desc: 'لوحة تحكم إدارية تمكن مسئولي الموارد البشرية من تتبع نسبة إنجاز وتفاعل الموظفين.'
    },
    {
      icon: 'fas fa-award',
      title: 'شهادات معتمدة للمؤسسة',
      desc: 'إصدار شهادات إتمام موثقة برقم تسلسلي خاص لكل موظف يجتاز متطلبات البرنامج.'
    },
    {
      icon: 'fas fa-user-tie',
      title: 'نخبة المستشارين والخبراء',
      desc: 'تقديم الجلسات من قبل خبراء ممارسين في سوق العمل الإقليمي والدولي.'
    }
  ];

  readonly packages: B2bPackage[] = [
    {
      title: 'باقة الشركات الناشئة',
      target: 'حتى 20 موظفاً',
      features: [
        'وصول لكافة الدورات المسجلة',
        'شهادات إتمام موثقة',
        'تقارير أداء شهرية',
        'دعم فني مخصص'
      ]
    },
    {
      title: 'باقة النمو والتطوير',
      target: 'من 20 إلى 100 موظف',
      features: [
        'كل ما في باقة الناشئة',
        'ورش عمل تفاعلية مباشرة',
        'حقيبة تدريبية مخصصة للشركة',
        'مدير حساب إداري مخصص'
      ],
      isPopular: true
    },
    {
      title: 'باقة المؤسسات الكبرى',
      target: 'أكثر من 100 موظف',
      features: [
        'مسارات تعلم مخصصة بالكامل',
        'ربط برمجية LMS عبر API',
        'جلسات كوتشينغ فردية',
        'اتفاقية مستوى خدمة SLA خاصة'
      ]
    }
  ];

  b2bForm: FormGroup = this.fb.group({
    companyName: ['', [Validators.required, Validators.minLength(3)]],
    contactName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    employeesCount: ['', [Validators.required]],
    trainingNeeds: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit(): void {
    this.titleService.setTitle('التدريب المؤسسي وحلول الشركات | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'حلول تدريب مؤسسي مخصصة للشركات والجهات الحكومية لرفع كفاءة رأس المال البشري وتطوير المهارات.'
    });
  }

  onSubmit(): void {
    if (this.b2bForm.invalid) {
      this.b2bForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.showToast.set(true);
      this.b2bForm.reset();

      setTimeout(() => {
        this.showToast.set(false);
      }, 4000);
    }, 1200);
  }

  isFieldInvalid(field: string): boolean {
    const control = this.b2bForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
