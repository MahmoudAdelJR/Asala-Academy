import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface TocItem {
  id: string;
  text: string;
}

@Component({
  selector: 'app-terms',
  standalone: true,
  templateUrl: './terms.html',
  styleUrl: './terms.scss'
})
export class TermsComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly activeTab = signal<'terms' | 'privacy'>('terms');
  readonly activeSection = signal<string>('');

  readonly termsToc: TocItem[] = [
    { id: 'sec1', text: '1. قبول الشروط' },
    { id: 'sec2', text: '2. التعريفات' },
    { id: 'sec3', text: '3. حساب المستخدم' },
    { id: 'sec4', text: '4. الرسوم والمدفوعات' },
    { id: 'sec5', text: '5. الملكية الفكرية' },
    { id: 'sec6', text: '6. إخلاء المسؤولية' }
  ];

  readonly privacyToc: TocItem[] = [
    { id: 'p-sec1', text: '1. مقدمة' },
    { id: 'p-sec2', text: '2. المعلومات التي نجمعها' },
    { id: 'p-sec3', text: '3. كيف نستخدم معلوماتك' },
    { id: 'p-sec4', text: '4. مشاركة المعلومات' },
    { id: 'p-sec5', text: '5. أمان البيانات' },
    { id: 'p-sec6', text: '6. حقوقك والوصول للبيانات' }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('الصفحات القانونية والخصوصية | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'اقرأ الشروط والأحكام وسياسة الخصوصية الخاصة بشركة وأكاديمية الأصالة.'
    });
  }

  setTab(tab: 'terms' | 'privacy'): void {
    this.activeTab.set(tab);
    this.activeSection.set(tab === 'terms' ? 'sec1' : 'p-sec1');
  }

  scrollToSection(id: string, event: Event): void {
    event.preventDefault();
    this.activeSection.set(id);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  }
}
