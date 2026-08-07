import { Component, OnInit, inject, signal, input } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

export interface CommentItem {
  name: string;
  avatar: string;
  date: string;
  content: string;
}

@Component({
  selector: 'app-article-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './article-detail.html',
  styleUrl: './article-detail.scss'
})
export class ArticleDetailComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  // Router param input binding
  readonly id = input<string>();

  readonly layoutVariant = signal<'standard' | 'wide'>('standard');

  readonly comments = signal<CommentItem[]>([
    {
      name: 'عبدالله السعدي',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      date: 'قبل يومين',
      content: 'مقال رائع ومفيد جداً! التطرق لنقاط إدارة الوقت والتفكير الاستراتيجي كان دقيقاً للغاية.'
    },
    {
      name: 'نورة المطيري',
      avatar: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=200&q=80',
      date: 'قبل 3 أيام',
      content: 'شكراً دكتور خالد على هذه النصائح القيمة. بالفعل المهارات الناعمة أصبحت حساسة جداً في المقابلات الوظيفية.'
    }
  ]);

  ngOnInit(): void {
    this.titleService.setTitle('أهم 10 مهارات مهنية يحتاجها سوق العمل في 2026 | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'اقرأ المقال الكامل حول أحدث المهارات المطلوبة في سوق العمل وكيفية اكتسابها وتطويرها.'
    });
  }

  toggleLayout(): void {
    this.layoutVariant.set(this.layoutVariant() === 'standard' ? 'wide' : 'standard');
  }

  onCommentSubmit(event: Event, nameInput: HTMLInputElement, msgInput: HTMLTextAreaElement): void {
    event.preventDefault();
    if (!nameInput.value.trim() || !msgInput.value.trim()) return;

    this.comments.update(list => [
      ...list,
      {
        name: nameInput.value.trim(),
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
        date: 'الآن',
        content: msgInput.value.trim()
      }
    ]);

    nameInput.value = '';
    msgInput.value = '';
    alert('تم إضافة تعليقك بنجاح!');
  }
}
