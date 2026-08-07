import { Component, OnInit, inject, signal, input } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-interactive-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './interactive-detail.html',
  styleUrl: './interactive-detail.scss'
})
export class InteractiveDetailComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  // Router param input
  readonly id = input<string>();

  readonly isBookingModalOpen = signal(false);
  readonly showBookingToast = signal(false);

  ngOnInit(): void {
    this.titleService.setTitle('ورشة عمل: احتراف العروض التقديمية المؤثرة | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'انضم لورشة العمل التفاعلية المباشرة عبر زوم لتعلم مهارات الإلقاء والتأثير وتصميم العروض.'
    });
  }

  openBookingModal(): void {
    this.isBookingModalOpen.set(true);
  }

  closeBookingModal(): void {
    this.isBookingModalOpen.set(false);
  }

  onBookingSubmit(event: Event): void {
    event.preventDefault();
    this.closeBookingModal();
    this.showBookingToast.set(true);

    setTimeout(() => {
      this.showBookingToast.set(false);
    }, 4000);
  }
}
