import { Component, OnInit, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss'
})
export class NotFoundComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private router = inject(Router);

  ngOnInit(): void {
    this.titleService.setTitle('404 | الصفحة غير موجودة | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'robots',
      content: 'noindex, nofollow'
    });
  }

  onSearch(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    if (input.value.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: input.value.trim() } });
    }
  }
}
