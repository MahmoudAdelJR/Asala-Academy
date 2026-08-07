import { Component, OnInit, inject, signal, input } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { DOCUMENT } from '@angular/common';

export interface CurriculumSection {
  id: string;
  title: string;
  duration: string;
  lessons: { title: string; duration: string; isPreview?: boolean }[];
}

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss'
})
export class CourseDetailComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  // Router parameter input
  readonly id = input<string>();

  readonly activeTab = signal<'overview' | 'curriculum' | 'instructor' | 'reviews'>('overview');
  readonly expandedSections = signal<Set<string>>(new Set(['c1']));
  readonly isVideoModalOpen = signal(false);
  readonly isEnrollModalOpen = signal(false);
  readonly showEnrollToast = signal(false);

  readonly curriculum: CurriculumSection[] = [
    {
      id: 'c1',
      title: 'الوحدة الأولى: المفاهيم الأساسية لإدارة المشاريع',
      duration: 'ساعة و30 دقيقة (3 دروس)',
      lessons: [
        { title: '1.1 ما هو المشروع؟ والفرق بين إدارة المشاريع والعمليات', duration: '25 دقيقة', isPreview: true },
        { title: '1.2 دور مدير المشروع والمهارات المطلوبة للنجاح', duration: '35 دقيقة' },
        { title: '1.3 دليلك لمجموعات العمليات ومجالات المعرفة في PMI', duration: '30 دقيقة' }
      ]
    },
    {
      id: 'c2',
      title: 'الوحدة الثانية: التخطيط وتحديد نطاق المشروع',
      duration: 'ساعتان (4 دروس)',
      lessons: [
        { title: '2.1 إعداد وثيقة المشروع (Project Charter)', duration: '30 دقيقة', isPreview: true },
        { title: '2.2 كيفية إنشاء هيكل تجزئة العمل (WBS)', duration: '40 دقيقة' },
        { title: '2.3 تقدير الميزانية والجداول الزمنية', duration: '50 دقيقة' }
      ]
    },
    {
      id: 'c3',
      title: 'الوحدة الثالثة: تنفيذ المشروع وإدارة المخاطر والتسليم',
      duration: 'ساعتان و30 دقيقة (5 دروس)',
      lessons: [
        { title: '3.1 إدارة فريق العمل والتواصل الفعال', duration: '45 دقيقة' },
        { title: '3.2 تحديد المخاطر ووضع خطط الاستجابة', duration: '45 دقيقة' },
        { title: '3.3 مراقبة الأداء وإغلاق المشروع بنجاح', duration: '60 دقيقة' }
      ]
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('أساسيات إدارة المشاريع الاحترافية (PMP) | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'دورة شاملة لتعلم منهجيات إدارة المشاريع من التخطيط إلى التنفيذ والتسليم وفق معايير PMI العالمية.'
    });

    this.injectCourseJsonLd();
  }

  setTab(tab: 'overview' | 'curriculum' | 'instructor' | 'reviews'): void {
    this.activeTab.set(tab);
  }

  toggleSection(id: string): void {
    this.expandedSections.update(set => {
      const next = new Set(set);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  isSectionExpanded(id: string): boolean {
    return this.expandedSections().has(id);
  }

  openVideoModal(): void {
    this.isVideoModalOpen.set(true);
  }

  closeVideoModal(): void {
    this.isVideoModalOpen.set(false);
  }

  openEnrollModal(): void {
    this.isEnrollModalOpen.set(true);
  }

  closeEnrollModal(): void {
    this.isEnrollModalOpen.set(false);
  }

  onEnrollSubmit(event: Event): void {
    event.preventDefault();
    this.closeEnrollModal();
    this.showEnrollToast.set(true);

    setTimeout(() => {
      this.showEnrollToast.set(false);
    }, 4000);
  }

  private injectCourseJsonLd(): void {
    const jsonLdData = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "أساسيات إدارة المشاريع الاحترافية (PMP)",
      "description": "دورة شاملة لتعلم منهجيات إدارة المشاريع من التخطيط إلى التنفيذ والتسليم.",
      "provider": {
        "@type": "Organization",
        "name": "أكاديمية الأصالة",
        "sameAs": "https://asala-academy.com"
      }
    };

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLdData);
    this.document.head.appendChild(script);
  }
}
