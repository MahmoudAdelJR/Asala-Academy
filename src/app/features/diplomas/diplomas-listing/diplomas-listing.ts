import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface Diploma {
  id: string;
  title: string;
  category: 'management' | 'language' | 'tech' | 'finance';
  categoryLabel: string;
  image: string;
  badge?: string;
  duration: string;
  level: string;
  studentsCount: number;
  description: string;
  price: string;
}

@Component({
  selector: 'app-diplomas-listing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './diplomas-listing.html',
  styleUrl: './diplomas-listing.scss'
})
export class DiplomasListingComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedCategory = signal<string>('all');

  readonly categories = [
    { id: 'all', label: 'كل الدبلومات' },
    { id: 'management', label: 'الإدارة والقيادة' },
    { id: 'language', label: 'اللغات والترجمة' },
    { id: 'tech', label: 'التقنية والبرمجة' },
    { id: 'finance', label: 'المالية والمحاسبة' }
  ];

  readonly diplomas: Diploma[] = [
    {
      id: '1',
      title: 'دبلوم الإدارة الاستراتيجية والقيادة المؤسسية',
      category: 'management',
      categoryLabel: 'الإدارة والقيادة',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      badge: 'الأكثر طلباً',
      duration: '6 أشهر',
      level: 'متقدم',
      studentsCount: 120,
      description: 'برنامج شامل لتأهيل القادة الإداريين لقيادة الفرق وتحقيق الأهداف الاستراتيجية بسلاسة.',
      price: '2,500 ر.س'
    },
    {
      id: '2',
      title: 'الدبلوم المهني في البرمجة وتطوير الويب',
      category: 'tech',
      categoryLabel: 'التقنية والبرمجة',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
      badge: 'جديد',
      duration: '8 أشهر',
      level: 'متوسط إلى متقدم',
      studentsCount: 95,
      description: 'تعلم تطوير التطبيقات والمواقع باستخدام أحدث التقنيات وبناء محفظة أعمال احترافية.',
      price: '3,200 ر.س'
    },
    {
      id: '3',
      title: 'دبلوم تعليم اللغة العربية للناطقين بغيرها',
      category: 'language',
      categoryLabel: 'اللغات والترجمة',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
      duration: '4 أشهر',
      level: 'جميع المستويات',
      studentsCount: 180,
      description: 'برنامج متخصص لتأهيل معلمي اللغة العربية بأساليب حديثة وتقنيات تفاعلية.',
      price: '1,800 ر.س'
    },
    {
      id: '4',
      title: 'دبلوم المحاسبة المالية والتحليل المالي',
      category: 'finance',
      categoryLabel: 'المالية والمحاسبة',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
      duration: '6 أشهر',
      level: 'متوسط',
      studentsCount: 110,
      description: 'إتقان إعداد القوائم المالية والتحليل المالي واتخاذ القرارات الاستثمارية.',
      price: '2,800 ر.س'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('برامج الدبلومات المهنية | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'تصفح برامج الدبلومات المهنية المعتمدة في الإدارة واللغات والتقنية والمالية.'
    });
  }

  setCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  get filteredDiplomas(): Diploma[] {
    const cat = this.selectedCategory();
    if (cat === 'all') return this.diplomas;
    return this.diplomas.filter(d => d.category === cat);
  }
}
