import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface ForumTopic {
  id: string;
  authorName: string;
  authorAvatarLetter: string;
  category: 'general' | 'management' | 'arabic' | 'tech';
  categoryLabel: string;
  timeAgo: string;
  title: string;
  content: string;
  upvotesCount: number;
  commentsCount: number;
  hasUpvoted?: boolean;
}

@Component({
  selector: 'app-community',
  standalone: true,
  templateUrl: './community.html',
  styleUrl: './community.scss'
})
export class CommunityComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly selectedCategory = signal<string>('all');
  readonly isNewTopicModalOpen = signal(false);
  readonly showToast = signal(false);

  readonly categories = [
    { id: 'all', label: 'الجميع', count: 42 },
    { id: 'general', label: 'نقاشات عامة', count: 18 },
    { id: 'management', label: 'الإدارة والقيادة', count: 12 },
    { id: 'arabic', label: 'اللغة العربية', count: 8 },
    { id: 'tech', label: 'التقنية والبرمجة', count: 4 }
  ];

  readonly topics = signal<ForumTopic[]>([
    {
      id: 't1',
      authorName: 'عبدالرحمن الشهري',
      authorAvatarLetter: 'ع',
      category: 'management',
      categoryLabel: 'الإدارة والقيادة',
      timeAgo: 'منذ ساعتين',
      title: 'كيف تتعامل مع مقاومة التغيير من قِبل أعضاء الفريق القدامى؟',
      content: 'نمر حالياً بمرحلة أتمتة وتحول رقمي في شركتنا، وهناك بعض الموظفين أصحاب الخبرة يرفضون استخدام النظام الجديد. ما هي أفضل الممارسات القيادية لاقناعهم والتغلب على هذه العقبة؟',
      upvotesCount: 24,
      commentsCount: 9,
      hasUpvoted: false
    },
    {
      id: 't2',
      authorName: 'فاطمة السالم',
      authorAvatarLetter: 'ف',
      category: 'arabic',
      categoryLabel: 'اللغة العربية',
      timeAgo: 'منذ 5 ساعات',
      title: 'ما الفرق بين "بناءً على" و "بناءً عليه" في صياغة الخطابات الرسمية؟',
      content: 'أجد خلطاً كبيراً في استخدامهما عند مراجعة المراسلات اليومية، أرجو من المتخصصين إيضاح السياق الدقيق لكل منهما مع أمثلة سريعة.',
      upvotesCount: 15,
      commentsCount: 6,
      hasUpvoted: false
    },
    {
      id: 't3',
      authorName: 'ياسر الغامدي',
      authorAvatarLetter: 'ي',
      category: 'tech',
      categoryLabel: 'التقنية والبرمجة',
      timeAgo: 'قبل يوم واحد',
      title: 'نصائح للمبتدئين في تحليل البيانات باستخدام Excel البتقدم',
      content: 'شاركت معكم اليوم أهم الروابط والدوال الأكثر استخداماً في تحليل مبيعات الشركات (VLOOKUP, INDEX/MATCH, Pivot Tables). يمكنك الاطلاع على المرفقات.',
      upvotesCount: 42,
      commentsCount: 14,
      hasUpvoted: true
    }
  ]);

  ngOnInit(): void {
    this.titleService.setTitle('مجتمع الأصالة | ملتقى الطلاب والخرّيجين والخبراء');
    this.metaService.updateTag({
      name: 'description',
      content: 'شارِك في نقاشات مجتمع الأصالة التعليمي، اطرح أسئلتك، وتبادل الخبرات مع زملائك والمدربين.'
    });
  }

  setCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  get filteredTopics(): ForumTopic[] {
    const cat = this.selectedCategory();
    if (cat === 'all') return this.topics();
    return this.topics().filter(t => t.category === cat);
  }

  toggleUpvote(topicId: string): void {
    this.topics.update(list => list.map(t => {
      if (t.id === topicId) {
        const nextUpvoted = !t.hasUpvoted;
        return {
          ...t,
          hasUpvoted: nextUpvoted,
          upvotesCount: nextUpvoted ? t.upvotesCount + 1 : t.upvotesCount - 1
        };
      }
      return t;
    }));
  }

  openModal(): void {
    this.isNewTopicModalOpen.set(true);
  }

  closeModal(): void {
    this.isNewTopicModalOpen.set(false);
  }

  onNewTopicSubmit(event: Event, titleInput: HTMLInputElement, contentInput: HTMLTextAreaElement): void {
    event.preventDefault();
    if (!titleInput.value.trim() || !contentInput.value.trim()) return;

    const newTopic: ForumTopic = {
      id: 't_' + Date.now(),
      authorName: 'مستخدم جديد',
      authorAvatarLetter: 'م',
      category: 'general',
      categoryLabel: 'نقاشات عامة',
      timeAgo: 'الآن',
      title: titleInput.value.trim(),
      content: contentInput.value.trim(),
      upvotesCount: 1,
      commentsCount: 0,
      hasUpvoted: true
    };

    this.topics.update(list => [newTopic, ...list]);
    this.closeModal();
    this.showToast.set(true);

    setTimeout(() => {
      this.showToast.set(false);
    }, 3500);
  }
}
