import { Component, OnInit, inject, signal, input } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-diploma-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './diploma-detail.html',
  styleUrl: './diploma-detail.scss'
})
export class DiplomaDetailComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  // Router param input
  readonly id = input<string>();

  readonly activeTab = signal<'overview' | 'curriculum' | 'instructor'>('overview');
  readonly isApplyModalOpen = signal(false);
  readonly showApplyToast = signal(false);

  ngOnInit(): void {
    this.titleService.setTitle('دبلوم الإدارة الاستراتيجية والقيادة المؤسسية | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'برنامج دبلوم مهني متكامل يمتد لـ 6 أشهر لإعداد القادة الإداريين في المؤسسات والشركات.'
    });
  }

  setTab(tab: 'overview' | 'curriculum' | 'instructor'): void {
    this.activeTab.set(tab);
  }

  openApplyModal(): void {
    this.isApplyModalOpen.set(true);
  }

  closeApplyModal(): void {
    this.isApplyModalOpen.set(false);
  }

  onApplySubmit(event: Event): void {
    event.preventDefault();
    this.closeApplyModal();
    this.showApplyToast.set(true);

    setTimeout(() => {
      this.showApplyToast.set(false);
    }, 4000);
  }
}
