import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  link: string;
}

export interface PartnerItem {
  name: string;
}

export interface StatItem {
  icon: string;
  number: string;
  label: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly isVideoModalOpen = signal(false);

  readonly services: ServiceItem[] = [
    {
      icon: 'fas fa-briefcase',
      title: 'التدريب المهني',
      description: 'برامج تدريبية متخصصة في تطوير المهارات المهنية والإدارية والقيادية وفق أحدث المعايير العالمية',
      link: '/courses'
    },
    {
      icon: 'fas fa-language',
      title: 'اللغة العربية',
      description: 'دورات متخصصة في تعليم اللغة العربية وآدابها للناطقين بها وغير الناطقين بها بمستويات مختلفة',
      link: '/courses'
    },
    {
      icon: 'fas fa-building',
      title: 'تدريب الشركات',
      description: 'حلول تدريبية متكاملة للشركات والمؤسسات مصممة خصيصاً لتطوير الكوادر البشرية وتحقيق الأهداف',
      link: '/b2b'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'التطوير المهني',
      description: 'برامج تطوير ذاتي ومهني تشمل القيادة والإدارة والتواصل وإدارة الوقت وحل المشكلات',
      link: '/diplomas'
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'الاستشارات',
      description: 'خدمات استشارية متخصصة في تطوير المؤسسات وبناء القدرات وتصميم الحلول التدريبية المبتكرة',
      link: '/b2b'
    },
    {
      icon: 'fas fa-certificate',
      title: 'الشهادات المعتمدة',
      description: 'برامج تدريبية معتمدة دولياً تمنح المتدربين شهادات موثقة تعترف بها المؤسسات الرسمية',
      link: '/certificate'
    }
  ];

  readonly stats: StatItem[] = [
    { icon: 'fas fa-user-graduate', number: '12,000', label: 'متدرب ومتدربة' },
    { icon: 'fas fa-book-open', number: '50', label: 'برنامج معتمد' },
    { icon: 'fas fa-award', number: '15', label: 'جائزة تميّز' },
    { icon: 'fas fa-smile', number: '98%', label: 'نسبة الرضا' }
  ];

  readonly partners: PartnerItem[] = [
    { name: 'أرامكو' },
    { name: 'سابك' },
    { name: 'STC' },
    { name: 'الراجحي' },
    { name: 'الأهلي' },
    { name: 'طيران ناس' },
    { name: 'معادن' },
    { name: 'العثيم' },
    { name: 'المراعي' },
    { name: 'صدارة' },
    { name: 'تداول' },
    { name: 'رواتب' }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('أكاديمية الأصالة | للتدريب والتطوير المهني');
    this.metaService.updateTag({
      name: 'description',
      content: 'أكاديمية الأصالة رائدة في تقديم برامج التدريب المهني واللغة العربية والتطوير المؤسسي، ونحتفي بثقة أكثر من 12,000 متدرب.'
    });
  }

  openVideoModal(): void {
    this.isVideoModalOpen.set(true);
  }

  closeVideoModal(): void {
    this.isVideoModalOpen.set(false);
  }

  onContactSubmit(event: Event): void {
    event.preventDefault();
    alert('شكراً لتواصلك مع أكاديمية الأصالة! تم استلام طلبك وسيتواصل معك فريقنا في أقرب وقت.');
  }
}
