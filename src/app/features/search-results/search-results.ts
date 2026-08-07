import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';

export interface SearchResultItem {
  id: string;
  type: 'course' | 'instructor' | 'article';
  typeLabel: string;
  title: string;
  snippet: string;
  rating?: number;
  price?: number;
  image: string;
  link: string;
}

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './search-results.html',
  styleUrl: './search-results.scss'
})
export class SearchResultsComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private route = inject(ActivatedRoute);

  readonly searchQuery = signal<string>('إدارة المشاريع');
  readonly selectedType = signal<string>('all');

  readonly allResults: SearchResultItem[] = [
    {
      id: 'sr1',
      type: 'course',
      typeLabel: 'دورة تدريبية',
      title: 'أساسيات إدارة المشاريع الاحترافية (PMP)',
      snippet: 'تعلم أهم المهارات المعتمدة عالمياً في تخطيط وتنفيذ وحوكمة المشاريع مع شهادة معتمدة.',
      rating: 4.9,
      price: 490,
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80',
      link: '/courses/1'
    },
    {
      id: 'sr2',
      type: 'instructor',
      typeLabel: 'مدرب خبير',
      title: 'د. خالد العمري',
      snippet: 'استشاري التخطيط الاستراتيجي وإدارة المشاريع المؤسسية، مدرب معتمد من معهد PMP.',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
      link: '/instructors/1'
    },
    {
      id: 'sr3',
      type: 'article',
      typeLabel: 'مقالة إثرائية',
      title: 'أهم 5 أدوات لإدارة المشاريع الرقمية في عام 2026',
      snippet: 'استعرض معنا أبرز المنصات والتطبيقات الحديثة التي ترفع إنتاجية فريق عملك.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
      link: '/blog/1'
    },
    {
      id: 'sr4',
      type: 'course',
      typeLabel: 'دورة تدريبية',
      title: 'القيادة التنفيذية وإدارة التغيير المؤسسي',
      snippet: 'تطوير القيادات والتغلب على مقاومة التغيير في بيئة العمل الرقمية.',
      rating: 4.8,
      price: 650,
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80',
      link: '/courses/2'
    }
  ];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery.set(params['q']);
      }
    });

    this.titleService.setTitle(`نتائج البحث عن "${this.searchQuery()}" | أكاديمية الأصالة`);
    this.metaService.updateTag({
      name: 'robots',
      content: 'noindex, follow'
    });
  }

  setTypeFilter(type: string): void {
    this.selectedType.set(type);
  }

  onSearchInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.searchQuery.set(val);
  }

  get filteredResults(): SearchResultItem[] {
    const q = this.searchQuery().toLowerCase().trim();
    const type = this.selectedType();

    return this.allResults.filter(item => {
      const matchesType = type === 'all' || item.type === type;
      const matchesQuery = !q || item.title.toLowerCase().includes(q) || item.snippet.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }
}
