import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-page-stub',
  standalone: true,
  template: '<div class="container section-pad text-center"><h1>نتائج البحث</h1><p class="text-muted">جاري بناء هذه الصفحة...</p></div>'
})
export class SearchComponent {
  private titleService = inject(Title);
  constructor() {
    this.titleService.setTitle('نتائج البحث | أكاديمية الأصالة');
  }
}
