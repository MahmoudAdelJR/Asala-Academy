import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorAvatar: string;
  image: string;
  excerpt: string;
  isFeatured?: boolean;
}

@Component({
  selector: 'app-blog-listing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './blog-listing.html',
  styleUrl: './blog-listing.scss'
})
export class BlogListingComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedCategory = signal<string>('all');
  readonly searchQuery = signal<string>('');

  readonly categories = [
    { id: 'all', label: 'الكل' },
    { id: 'dev', label: 'التطوير المهني' },
    { id: 'arabic', label: 'اللغة العربية' },
    { id: 'leadership', label: 'القيادة والإدارة' },
    { id: 'general', label: 'مقالات عامة' }
  ];

  readonly articles: Article[] = [
    {
      id: '1',
      title: 'أهم 10 مهارات مهنية يحتاجها سوق العمل في 2026',
      category: 'التطوير المهني',
      date: '15 يناير 2026',
      readTime: '5 دقائق',
      author: 'د. خالد العمري',
      authorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
      excerpt: 'تعرف على أبرز المهارات المطلوبة في مختلف القطاعات وكيفية اكتسابها وتطويرها لتحقيق التميز في مسارك المهني.',
      isFeatured: true
    },
    {
      id: '2',
      title: 'كيف تختار البرنامج التدريبي المناسب لأهدافك الوظيفية؟',
      category: 'التطوير المهني',
      date: '10 يناير 2026',
      readTime: '4 دقائق',
      author: 'أ. سارة الأحمد',
      authorAvatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
      excerpt: 'دليل عملي لمساعدتك في تقييم احتياجاتك التدريبية واختيار البرامج الأكثر فاعلية لتطوير قدراتك.'
    },
    {
      id: '3',
      title: 'أساليب حديثة في تعليم اللغة العربية للناطقين بغيرها',
      category: 'اللغة العربية',
      date: '05 يناير 2026',
      readTime: '6 دقائق',
      author: 'أ. منى عبدالله',
      authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
      excerpt: 'استعراض لأحدث المناهج والاستراتيجيات التفاعلية المستخدمة في تدريس اللغة العربية عالمياً.'
    },
    {
      id: '4',
      title: 'استراتيجيات القيادة الفعالة في إدارة الفرق الهجينة',
      category: 'القيادة والإدارة',
      date: '28 ديسمبر 2025',
      readTime: '7 دقائق',
      author: 'أ. أحمد السالم',
      authorAvatar: 'https://images.unsplash.com/photo-1472094085969-1e3f3d59c3a8?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
      excerpt: 'كيف تقود فريقك بنجاح وتعزز الإنتاجية والتواصل في بيئة العمل المرنة بين المكتب والعمل عن بُعد.'
    },
    {
      id: '5',
      title: 'دور الشهادات المعتمدة في تسريع النمو المهني',
      category: 'مقالات عامة',
      date: '20 ديسمبر 2025',
      readTime: '5 دقائق',
      author: 'د. خالد العمري',
      authorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      excerpt: 'تحليل لأهمية الحصول على شهادات موثقة من جهات تدريبية رائدة وأثرها على السيرة الذاتية.'
    },
    {
      id: '6',
      title: 'إدارة الوقت والإنتاجية: تقنيات مثبتة للنجاح اليومي',
      category: 'التطوير المهني',
      date: '15 ديسمبر 2025',
      readTime: '4 دقائق',
      author: 'أ. سارة الأحمد',
      authorAvatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      excerpt: 'خطوات عملية لتنظيم جدولك اليومي وتقليل التشتت وتحقيق أهدافك بفاعلية أعلى.'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('المدونة | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'اقرأ أحدث المقالات والنصائح المهنية والتعليمية من خبراء أكاديمية الأصالة.'
    });
  }

  setCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  get filteredArticles(): Article[] {
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();
    
    return this.articles.filter(a => {
      const matchCat = cat === 'all' || 
        (cat === 'dev' && a.category === 'التطوير المهني') ||
        (cat === 'arabic' && a.category === 'اللغة العربية') ||
        (cat === 'leadership' && a.category === 'القيادة والإدارة') ||
        (cat === 'general' && a.category === 'مقالات عامة');

      const matchQuery = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }

  get featuredArticle(): Article | undefined {
    return this.articles.find(a => a.isFeatured);
  }
}
