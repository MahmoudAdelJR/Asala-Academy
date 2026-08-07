import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_CONFIG } from '../../config/footer.config';
import { SITE_CONFIG } from '../../config/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {
  readonly footerConfig = FOOTER_CONFIG;
  readonly siteConfig = SITE_CONFIG;

  onNewsletterSubmit(event: Event): void {
    event.preventDefault();
    alert('شكراً لاشتراكك في النشرة البريدية لأكاديمية الأصالة!');
  }
}
