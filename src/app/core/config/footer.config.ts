export interface FooterLink {
  label: string;
  route: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: string;
  icon: string;
  url: string;
}

export interface FooterConfig {
  aboutText: string;
  columns: FooterColumn[];
  socialLinks: SocialLink[];
  copyright: string;
  contactEmail: string;
  contactPhone: string;
}

export const FOOTER_CONFIG: FooterConfig = {
  aboutText: 'أكاديمية الأصالة هي منصة تعليمية رائدة تهدف إلى تقديم أفضل البرامج التدريبية والدبلومات التخصصية لتطوير المهارات المتقدمة في مختلف المجالات.',
  columns: [
    {
      title: 'روابط سريعة',
      links: [
        { label: 'الرئيسية', route: '/' },
        { label: 'عن الأكاديمية', route: '/about' },
        { label: 'الدورات التدريبية', route: '/courses' },
        { label: 'الدبلومات التخصصية', route: '/diplomas' },
        { label: 'الندوات والفعاليات', route: '/webinars' }
      ]
    },
    {
      title: 'الدعم والمساعدة',
      links: [
        { label: 'مركز المساعدة (FAQ)', route: '/faq' },
        { label: 'آراء المتدربين', route: '/reviews' },
        { label: 'توثيق الشهادات', route: '/certificate' },
        { label: 'الصفحات القانونية والشروط', route: '/terms' },
        { label: 'تواصل معنا', route: '/contact' }
      ]
    },
    {
      title: 'الشركاء والأعمال',
      links: [
        { label: 'التدريب المؤسسي B2B', route: '/b2b' },
        { label: 'الانضمام كمدرب', route: '/instructors' },
        { label: 'مجتمع الأصالة', route: '/community' }
      ]
    }
  ],
  socialLinks: [
    { platform: 'Twitter', icon: 'fa-brands fa-x-twitter', url: '#' },
    { platform: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: '#' },
    { platform: 'YouTube', icon: 'fa-brands fa-youtube', url: '#' },
    { platform: 'Instagram', icon: 'fa-brands fa-instagram', url: '#' }
  ],
  copyright: 'جميع الحقوق محفوظة © 2026 أكاديمية الأصالة للتدريب والتطوير',
  contactEmail: 'info@asala-academy.com',
  contactPhone: '+966 50 000 0000'
};
