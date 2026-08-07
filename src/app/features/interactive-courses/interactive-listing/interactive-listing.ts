import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface InteractiveWorkshop {
  id: string;
  title: string;
  category: 'live' | 'offline';
  formatLabel: string;
  location: string;
  seatsLeft: number;
  day: string;
  month: string;
  fullDate: string;
  time: string;
  instructor: string;
  instructorAvatarLetter: string;
  price: string;
}

@Component({
  selector: 'app-interactive-listing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './interactive-listing.html',
  styleUrl: './interactive-listing.scss'
})
export class InteractiveListingComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedCategory = signal<string>('all');

  readonly categories = [
    { id: 'all', label: 'الكل' },
    { id: 'live', label: 'بث مباشر (Online)' },
    { id: 'offline', label: 'حضوري (Offline)' }
  ];

  readonly workshops: InteractiveWorkshop[] = [
    {
      id: '1',
      title: 'ورشة عمل: احتراف العروض التقديمية المؤثرة',
      category: 'live',
      formatLabel: 'بث مباشر (Zoom)',
      location: 'عبر الإنترنت',
      seatsLeft: 5,
      day: '15',
      month: 'يونيو',
      fullDate: 'السبت، 15 يونيو 2026',
      time: '4:00 م - 8:00 م (4 ساعات)',
      instructor: 'أ. سارة الأحمد',
      instructorAvatarLetter: 'س',
      price: '350 ر.س'
    },
    {
      id: '2',
      title: 'جلسة تدريبية: الذكاء الاصطناعي في تحليل البيانات',
      category: 'offline',
      formatLabel: 'مقر الأكاديمية (الرياض)',
      location: 'الرياض - حي العليا',
      seatsLeft: 8,
      day: '20',
      month: 'يونيو',
      fullDate: 'الخميس، 20 يونيو 2026',
      time: '5:00 م - 9:00 م (4 ساعات)',
      instructor: 'أ. أحمد السالم',
      instructorAvatarLetter: 'أ',
      price: '500 ر.س'
    },
    {
      id: '3',
      title: 'ورشة تفاعلية: مهارات القيادة وإدارة فرق العمل',
      category: 'live',
      formatLabel: 'بث مباشر (Zoom)',
      location: 'عبر الإنترنت',
      seatsLeft: 3,
      day: '25',
      month: 'يونيو',
      fullDate: 'الثلاثاء، 25 يونيو 2026',
      time: '6:00 م - 9:00 م (3 ساعات)',
      instructor: 'د. خالد العمري',
      instructorAvatarLetter: 'خ',
      price: '400 ر.س'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('الدورات والورش التفاعلية المباشرة | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'احجز مكانك في الورش والدورات التفاعلية المباشرة (أونلاين وحضوري) مع نخبة المدربين.'
    });
  }

  setCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  get filteredWorkshops(): InteractiveWorkshop[] {
    const cat = this.selectedCategory();
    if (cat === 'all') return this.workshops;
    return this.workshops.filter(w => w.category === cat);
  }
}
