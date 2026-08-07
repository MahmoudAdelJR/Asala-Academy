import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface ReviewItem {
  id: string;
  name: string;
  avatarLetter: string;
  course: string;
  date: string;
  rating: number;
  content: string;
  isVerified: boolean;
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  templateUrl: './reviews.html',
  styleUrl: './reviews.scss'
})
export class ReviewsComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedRatingFilter = signal<string>('all');
  readonly isReviewModalOpen = signal(false);
  readonly selectedStar = signal<number>(5);
  readonly showToast = signal(false);

  readonly filterOptions = [
    { id: 'all', label: 'الجميع' },
    { id: '5', label: '5 نجوم (720)' },
    { id: '4', label: '4 نجوم (110)' },
    { id: '3', label: '3 نجوم (15)' }
  ];

  readonly reviewsList: ReviewItem[] = [
    {
      id: 'r1',
      name: 'نورة الحربي',
      avatarLetter: 'ن',
      course: 'ورشة الذكاء العاطفي',
      date: 'منذ شهرين',
      rating: 5,
      content: 'ورشة غيرت حياتي الشخصية والمهنية! فهمت كيف أتعامل مع ضغوط العمل وكيف أفهم زملائي. المدربة كانت رائعة وبيئة الأكاديمية مريحة جداً ومجهزة بأحدث التقنيات.',
      isVerified: true
    },
    {
      id: 'r2',
      name: 'محمد الدوسري',
      avatarLetter: 'م',
      course: 'دبلوم إدارة الأعمال',
      date: 'منذ أسبوعين',
      rating: 5,
      content: 'الدبلوم ممتازة والمحتوى عملي جداً وركز على حالات دراسية واقعية من الشركات المحلية. حصلت على ترقية في عملي بعد التخرج مباشرة!',
      isVerified: true
    },
    {
      id: 'r3',
      name: 'ريم القحطاني',
      avatarLetter: 'ر',
      course: 'دورة تعليم اللغة العربية',
      date: 'منذ 3 أسابيع',
      rating: 4,
      content: 'تجربة ممتازة في تعلم مهارات الكتابة الإدارية وتدقيق النصوص. المادة الشارحة جيدة جداً والمدرب متمكن للغاية.',
      isVerified: true
    },
    {
      id: 'r4',
      name: 'خالد العتيبي',
      avatarLetter: 'خ',
      course: 'دورة القيادة والإدارة',
      date: 'منذ شهر',
      rating: 5,
      content: 'أفضل دورة قيادية حضرتها بلا منازع. الشرح مبسط والتطبيقات العملية ممتازة جداً، وأنصح كل مدير بالالتحاق بها.',
      isVerified: true
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('آراء المتدربين | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'اقرأ تجارب وآراء آلاف المتدربين والخرّيجين في أكاديمية الأصالة.'
    });
  }

  setFilter(filterId: string): void {
    this.selectedRatingFilter.set(filterId);
  }

  get filteredReviews(): ReviewItem[] {
    const f = this.selectedRatingFilter();
    if (f === 'all') return this.reviewsList;
    return this.reviewsList.filter(r => r.rating === parseInt(f, 10));
  }

  openModal(): void {
    this.isReviewModalOpen.set(true);
  }

  closeModal(): void {
    this.isReviewModalOpen.set(false);
  }

  setStar(star: number): void {
    this.selectedStar.set(star);
  }

  onReviewSubmit(event: Event): void {
    event.preventDefault();
    this.closeModal();
    this.showToast.set(true);

    setTimeout(() => {
      this.showToast.set(false);
    }, 3500);
  }
}
