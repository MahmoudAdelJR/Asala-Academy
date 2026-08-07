import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-page-stub',
  standalone: true,
  template: '<div class="container section-pad text-center"><h1>السلة والدفع</h1><p class="text-muted">جاري بناء هذه الصفحة...</p></div>'
})
export class CartCheckoutComponent {
  private titleService = inject(Title);
  constructor() {
    this.titleService.setTitle('السلة والدفع | أكاديمية الأصالة');
  }
}
