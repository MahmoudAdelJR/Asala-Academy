import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

export interface FaqItem {
  id: string;
  category: 'courses' | 'payment' | 'certificates' | 'technical';
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  templateUrl: './faq.html',
  styleUrl: './faq.scss'
})
export class FaqComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  readonly activeCategory = signal<string>('all');
  readonly searchQuery = signal<string>('');
  readonly expandedItems = signal<Set<string>>(new Set(['q1']));
  readonly activePriority = signal<'low' | 'medium' | 'high'>('medium');
  readonly isSubmittingTicket = signal(false);
  readonly showTicketToast = signal(false);

  readonly categories = [
    { id: 'all', label: 'الجميع', icon: 'fas fa-th-large' },
    { id: 'courses', label: 'الدورات والبرامج', icon: 'fas fa-graduation-cap' },
    { id: 'payment', label: 'الدفع والفواتير', icon: 'fas fa-credit-card' },
    { id: 'certificates', label: 'الشهادات والتوثيق', icon: 'fas fa-certificate' },
    { id: 'technical', label: 'الدعم التقني', icon: 'fas fa-laptop-code' }
  ];

  readonly faqItems: FaqItem[] = [
    {
      id: 'q1',
      category: 'courses',
      question: 'كيف يمكنني التسجيل في دورة تدريبية؟',
      answer: 'يمكنك التسجيل بسهولة عن طريق تصفح قائمة الدورات، ثم النقر على زر "انضم الآن" واتباع خطوات إنشاء الحساب وإتمام عملية التسجيل.'
    },
    {
      id: 'q2',
      category: 'courses',
      question: 'هل الدورات التدريبية المتاحة مسجلة أم مباشرة؟',
      answer: 'نقدم كلا النوعين! لدينا دورات مسجلة يمكنك مشاهدتها في أي وقت، وورش عمل تفاعلية مباشرة عبر زوم مع مدربين خبراء.'
    },
    {
      id: 'q3',
      category: 'payment',
      question: 'ما هي طرق الدفع المتاحة بالأكاديمية؟',
      answer: 'نوفر وسائل دفع متعددة وآمنة تشمل البطاقات الائتمانية (مدى، فيزا، ماستركارد)، Apple Pay، والتحويل البنكي المباشر.'
    },
    {
      id: 'q4',
      category: 'certificates',
      question: 'هل الشهادات الصادرة من أكاديمية الأصالة معتمدة؟',
      answer: 'نعم، جميع شهاداتنا موثقة برقم تسلسلي خاص كود QR، ويمكن للجهات الرسمية والمؤسسات التحقق من صحتها مباشرة عبر بوابة توثيق الشهادات.'
    },
    {
      id: 'q5',
      category: 'technical',
      question: 'ماذا أفعل إذا واجهت مشكلة في تشغيل فيديوهات الدورة؟',
      answer: 'تأكد أولاً من جودة اتصال الإنترنت لديك وتحديث متصفحك. إذا استمرت المشكلة، يمكنك التواصل مباشرة مع الدعم الفني عبر نموذج التذاكر بالأسفل.'
    },
    {
      id: 'q6',
      category: 'payment',
      question: 'هل يمكنني الاسترداد أو الإلغاء بعد التسجيل؟',
      answer: 'نعم، يخضع ذلك لسياسة الاسترداد الخاصة بنا، حيث يمكن إلغاء التسجيل واسترداد المبلغ كاملاً خلال 7 أيام من الشراء بشرط عدم إتمام أكثر من 20% من المحتوى.'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('مركز المساعدة والدعم | الأسئلة الشائعة | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'إجابات شاملة على جميع الأسئلة الشائعة حول التسجيل في الدورات، الشهادات المعتمدة، طرق الدفع، والدعم الفني.'
    });

    this.injectJsonLd();
  }

  setCategory(catId: string): void {
    this.activeCategory.set(catId);
  }

  toggleFaq(id: string): void {
    this.expandedItems.update(set => {
      const next = new Set(set);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  isExpanded(id: string): boolean {
    return this.expandedItems().has(id);
  }

  get filteredFaqs(): FaqItem[] {
    const cat = this.activeCategory();
    const q = this.searchQuery().trim().toLowerCase();

    return this.faqItems.filter(item => {
      const matchCat = cat === 'all' || item.category === cat;
      const matchQuery = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }

  setPriority(p: 'low' | 'medium' | 'high'): void {
    this.activePriority.set(p);
  }

  onTicketSubmit(event: Event): void {
    event.preventDefault();
    this.isSubmittingTicket.set(true);

    setTimeout(() => {
      this.isSubmittingTicket.set(false);
      this.showTicketToast.set(true);
      (event.target as HTMLFormElement).reset();

      setTimeout(() => {
        this.showTicketToast.set(false);
      }, 3500);
    }, 1200);
  }

  private injectJsonLd(): void {
    const jsonLdData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": this.faqItems.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    };

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLdData);
    this.document.head.appendChild(script);
  }
}
