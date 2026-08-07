import { Component, OnInit, inject, signal, input } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-instructor-profile',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './instructor-profile.html',
  styleUrl: './instructor-profile.scss'
})
export class InstructorProfileComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  // Router param input
  readonly id = input<string>();

  readonly activeTab = signal<'bio' | 'courses' | 'reviews'>('bio');

  ngOnInit(): void {
    this.titleService.setTitle('د. خالد العمري | السيرة الذاتية والبرامج | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'description',
      content: 'تعرف على السيرة الذاتية والخبرات والمؤهلات الأكاديمية للدكتور خالد العمري والدورات التي يقدمها.'
    });

    this.injectPersonJsonLd();
  }

  setTab(tab: 'bio' | 'courses' | 'reviews'): void {
    this.activeTab.set(tab);
  }

  private injectPersonJsonLd(): void {
    const jsonLdData = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "د. خالد العمري",
      "jobTitle": "استشاري التطوير الإداري والقيادي",
      "worksFor": {
        "@type": "Organization",
        "name": "أكاديمية الأصالة"
      }
    };

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLdData);
    this.document.head.appendChild(script);
  }
}
