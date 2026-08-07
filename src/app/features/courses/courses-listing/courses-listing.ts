import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface Course {
  id: string;
  title: string;
  category: 'arabic' | 'management' | 'marketing' | 'soft' | 'tech';
  categoryLabel: string;
  image: string;
  lessons: number;
  hours: number;
  rating: number;
  reviewsCount: number;
  instructor: string;
  instructorAvatarLetter: string;
  price: string;
}

@Component({
  selector: 'app-courses-listing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './courses-listing.html',
  styleUrl: './courses-listing.scss'
})
export class CoursesListingComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedCategory = signal<string>('all');
  readonly searchQuery = signal<string>('');

  readonly categories = [
    { id: 'all', label: 'الجميع' },
    { id: 'arabic', label: 'اللغة العربية' },
    { id: 'management', label: 'الإدارة والقيادة' },
    { id: 'marketing', label: 'التسويق' },
    { id: 'soft', label: 'المهارات الناعمة' },
    { id: 'tech', label: 'التقنية' }
  ];

  readonly courses: Course[] = [
    {
      id: '1',
      title: 'مهارات المراسلات والتقارير الإدارية باللغة العربية',
      category: 'arabic',
      categoryLabel: 'اللغة العربية',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
      lessons: 12,
      hours: 6,
      rating: 4.8,
      reviewsCount: 128,
      instructor: 'د. خالد العمري',
      instructorAvatarLetter: 'خ',
      price: '490 ر.س'
    },
    {
      id: '2',
      title: 'التسويق الرقمي وصناعة المحتوى التجاري',
      category: 'marketing',
      categoryLabel: 'التسويق',
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80',
      lessons: 18,
      hours: 9,
      rating: 4.9,
      reviewsCount: 210,
      instructor: 'سارة الأحمد',
      instructorAvatarLetter: 'س',
      price: '720 ر.س'
    },
    {
      id: '3',
      title: 'الذكاء العاطفي في بيئة العمل',
      category: 'soft',
      categoryLabel: 'مهارات ناعمة',
      image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80',
      lessons: 8,
      hours: 4,
      rating: 4.7,
      reviewsCount: 89,
      instructor: 'منى عبدالله',
      instructorAvatarLetter: 'م',
      price: '450 ر.س'
    },
    {
      id: '4',
      title: 'الاحتراف في برنامج الإكسل للأعمال',
      category: 'tech',
      categoryLabel: 'التقنية',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
      lessons: 25,
      hours: 12,
      rating: 4.6,
      reviewsCount: 340,
      instructor: 'أحمد السالم',
      instructorAvatarLetter: 'أ',
      price: '550 ر.س'
    },
    {
      id: '5',
      title: 'إدارة الوقت وإنجاز المهام بفعالية',
      category: 'management',
      categoryLabel: 'الإدارة',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
      lessons: 10,
      hours: 5,
      rating: 4.9,
      reviewsCount: 156,
      instructor: 'د. خالد العمري',
      instructorAvatarLetter: 'خ',
      price: '380 ر.س'
    },
    {
      id: '6',
      title: 'فن إلقاء العروض التقديمية المؤثرة',
      category: 'soft',
      categoryLabel: 'مهارات ناعمة',
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
      lessons: 15,
      hours: 7,
      rating: 4.5,
      reviewsCount: 75,
      instructor: 'سارة الأحمد',
      instructorAvatarLetter: 'س',
      price: '600 ر.س'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('دليل البرامج والدورات التدريبية | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'تصفح قائمة الدورات والبرامج التدريبية المعتمدة في التطوير المهني، الإدارة، التسويق، واللغة العربية.'
    });
  }

  setCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  get filteredCourses(): Course[] {
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();

    return this.courses.filter(course => {
      const matchCat = cat === 'all' || course.category === cat;
      const matchQuery = !q || course.title.toLowerCase().includes(q) || course.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }
}
