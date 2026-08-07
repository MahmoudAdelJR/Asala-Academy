import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface WebinarItem {
  id: string;
  title: string;
  category: 'upcoming' | 'recorded';
  badgeLabel: string;
  date: string;
  time: string;
  speaker: string;
  speakerTitle: string;
  speakerAvatar: string;
  image: string;
  description: string;
  isFeatured?: boolean;
}

@Component({
  selector: 'app-webinars',
  standalone: true,
  templateUrl: './webinars.html',
  styleUrl: './webinars.scss'
})
export class WebinarsComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedTab = signal<'upcoming' | 'recorded'>('upcoming');
  readonly isRegisterModalOpen = signal(false);
  readonly selectedWebinarTitle = signal<string>('مستقبل الذكاء الاصطناعي في التدريب');
  readonly showRegisterToast = signal(false);

  readonly webinars: WebinarItem[] = [
    {
      id: 'w1',
      title: 'مستقبل الذكاء الاصطناعي وتطبيقاته في التدريب والتعليم',
      category: 'upcoming',
      badgeLabel: 'قريباً - بث مباشر',
      date: 'الخميس، 28 يونيو 2026',
      time: '8:00 م (بتوقيت مكة المكرمة)',
      speaker: 'د. خالد العمري',
      speakerTitle: 'المدير العام وخبير التحول الرقمي',
      speakerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      description: 'ندوة حوارية تفاعلية تناقش أحدث أدوات الذكاء الاصطناعي وتأثيرها على تطوير المهارات والتعليم المستقبلي.',
      isFeatured: true
    },
    {
      id: 'w2',
      title: 'استراتيجيات التميز المؤسسي وتطوير القيادات',
      category: 'upcoming',
      badgeLabel: 'بث مباشر مجاني',
      date: 'الاثنين، 2 يوليو 2026',
      time: '7:30 م (بتوقيت مكة المكرمة)',
      speaker: 'أ. سارة الأحمد',
      speakerTitle: 'مستشارة التطوير القيادي',
      speakerAvatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
      description: 'جلسة إرشادية حول بناء القيادات والتغلب على عقبات التغيير في المؤسسات المعاصرة.'
    },
    {
      id: 'w3',
      title: 'فن الصياغة التعبيرية في الكتابة الإدارية',
      category: 'recorded',
      badgeLabel: 'تسجيل متاح',
      date: '10 مايو 2026',
      time: 'ساعتان',
      speaker: 'أ. منى عبدالله',
      speakerTitle: 'رئيسة قسم اللغة العربية',
      speakerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
      description: 'شاهد التسجيل الكامل لندوة الكتابة الرسمية وتجنب الأخطاء الشائعة في الخطابات والتقارير.'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('الندوات والفعاليات المجانية | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'احضر ندوات وفعاليات مجانية حية ومباشرة مع نخبة من الخبراء والاستشاريين.'
    });
  }

  setTab(tab: 'upcoming' | 'recorded'): void {
    this.selectedTab.set(tab);
  }

  get featuredWebinar(): WebinarItem | undefined {
    return this.webinars.find(w => w.isFeatured);
  }

  get filteredWebinars(): WebinarItem[] {
    const tab = this.selectedTab();
    return this.webinars.filter(w => w.category === tab && !w.isFeatured);
  }

  openRegisterModal(title: string): void {
    this.selectedWebinarTitle.set(title);
    this.isRegisterModalOpen.set(true);
  }

  closeRegisterModal(): void {
    this.isRegisterModalOpen.set(false);
  }

  onRegisterSubmit(event: Event): void {
    event.preventDefault();
    this.closeRegisterModal();
    this.showRegisterToast.set(true);

    setTimeout(() => {
      this.showRegisterToast.set(false);
    }, 4000);
  }
}
