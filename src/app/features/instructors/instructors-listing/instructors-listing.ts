import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface Instructor {
  id: string;
  name: string;
  role: string;
  category: 'management' | 'arabic' | 'tech' | 'marketing';
  image: string;
  rating: number;
  coursesCount: number;
  studentsCount: number;
  bio: string;
}

@Component({
  selector: 'app-instructors-listing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './instructors-listing.html',
  styleUrl: './instructors-listing.scss'
})
export class InstructorsListingComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedCategory = signal<string>('all');

  readonly categories = [
    { id: 'all', label: 'الجميع' },
    { id: 'management', label: 'الإدارة والقيادة' },
    { id: 'arabic', label: 'اللغة العربية' },
    { id: 'tech', label: 'التقنية والبرمجة' },
    { id: 'marketing', label: 'التسويق والإعلام' }
  ];

  readonly instructors: Instructor[] = [
    {
      id: '1',
      name: 'د. خالد العمري',
      role: 'استشاري التطوير الإداري والقيادي',
      category: 'management',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80',
      rating: 4.9,
      coursesCount: 8,
      studentsCount: 3400,
      bio: 'خبير في تصميم البرامج الإدارية والتطوير المؤسسي مع أكثر من 15 عاماً من الخبرة.'
    },
    {
      id: '2',
      name: 'أ. سارة الأحمد',
      role: 'مستشارة التواصل والتسويق الرقمي',
      category: 'marketing',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&q=80',
      rating: 4.8,
      coursesCount: 5,
      studentsCount: 2800,
      bio: 'متخصصة في بناء استراتيجيات التسويق وصناعة المحتوى الجماهيري المؤثر.'
    },
    {
      id: '3',
      name: 'أ. أحمد السالم',
      role: 'خبير البرمجة وتحليل البيانات',
      category: 'tech',
      image: 'https://images.unsplash.com/photo-1472094085969-1e3f3d59c3a8?w=500&q=80',
      rating: 4.9,
      coursesCount: 6,
      studentsCount: 4100,
      bio: 'مهندس برمجيات ومستشار تحليل البيانات الضخمة وأدوات الذكاء الاصطناعي.'
    },
    {
      id: '4',
      name: 'أ. منى عبدالله',
      role: 'رئيسة قسم المناهج واللغة العربية',
      category: 'arabic',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80',
      rating: 4.9,
      coursesCount: 4,
      studentsCount: 1900,
      bio: 'باحثة وأكاديمية متخصصة في تعليم مهارات العربية للناطقين بها وبغيرها.'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('نخبة المدربين والاستشاريين | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'تعرف على كادر المدربين والاستشاريين المعتمدين دولياً في أكاديمية الأصالة.'
    });
  }

  setCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  get filteredInstructors(): Instructor[] {
    const cat = this.selectedCategory();
    if (cat === 'all') return this.instructors;
    return this.instructors.filter(i => i.category === cat);
  }
}
