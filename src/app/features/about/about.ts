import { Component, OnInit, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface FacilityItem {
  title: string;
  image: string;
  isLarge?: boolean;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly values: CoreValue[] = [
    { icon: 'fas fa-gem', title: 'الجودة', description: 'نلتزم بأعلى معايير الجودة في جميع برامجنا وخدماتنا لنضمن تجربة استثنائية.' },
    { icon: 'fas fa-lightbulb', title: 'الابتكار', description: 'نتبنى أحدث الأساليب التعليمية والتقنيات لتقديم محتوى تدريبي مبتكر وفعال.' },
    { icon: 'fas fa-handshake', title: 'النزاهة', description: 'نعمل بشفافية ومصداقية كاملة في تعاملاتنا مع متدربينا وشركائنا.' },
    { icon: 'fas fa-users', title: 'المجتمع', description: 'نبني مجتمعاً تعليمياً داعماً يشجع على التفاعل وتبادل الخبرات.' }
  ];

  readonly team: TeamMember[] = [
    { name: 'د. خالد العمري', role: 'المدير العام', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80' },
    { name: 'أ. سارة الأحمد', role: 'رئيسة قسم التدريب', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&q=80' },
    { name: 'أ. أحمد السالم', role: 'مدير البرامج التقنية', image: 'https://images.unsplash.com/photo-1472094085969-1e3f3d59c3a8?w=500&q=80' },
    { name: 'أ. منى عبدالله', role: 'رئيسة قسم اللغة العربية', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80' }
  ];

  readonly facilities: FacilityItem[] = [
    { title: 'قاعات تدريب حديثة', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80', isLarge: true },
    { title: 'المكتبة الرقمية', image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=500&q=80' },
    { title: 'القاعة الكبرى', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&q=80' },
    { title: 'مختبرات الحاسب', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&q=80' },
    { title: 'منطقة الاستراحة', image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=500&q=80' }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('من نحن | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'تعرف على قصة أكاديمية الأصالة، رؤيتنا، رسالتنا، قيمنا الجوهرية، وفريق العمل الرائد في التدريب المهني.'
    });
  }
}
