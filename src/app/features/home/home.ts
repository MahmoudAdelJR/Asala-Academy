import { Component, OnInit, AfterViewInit, inject, signal, ElementRef } from '@angular/core';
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

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit, AfterViewInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private elRef = inject(ElementRef);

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

  ngAfterViewInit(): void {
    this.initCounterObserver();
  }

  private initCounterObserver(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const counterElements = this.elRef.nativeElement.querySelectorAll('[data-count]') as NodeListOf<HTMLElement>;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const targetEl = entry.target as HTMLElement;
        if (entry.isIntersecting && !targetEl.dataset['animated']) {
          targetEl.dataset['animated'] = 'true';
          const targetValue = parseInt(targetEl.getAttribute('data-count') || '0', 10);
          this.animateCount(targetEl, targetValue);
        }
      });
    }, { threshold: 0.2 });

    counterElements.forEach(el => observer.observe(el));
  }

  private animateCount(el: HTMLElement, target: number): void {
    const duration = 2200;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * target);

      el.textContent = current.toLocaleString('en-US');

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString('en-US');
      }
    };

    requestAnimationFrame(update);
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
