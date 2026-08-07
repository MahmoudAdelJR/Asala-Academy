export interface SiteConfig {
  name: string;
  tagline: string;
  defaultTitle: string;
  defaultDescription: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export const SITE_CONFIG: SiteConfig = {
  name: 'أكاديمية الأصالة',
  tagline: 'منصة التدريب والتطوير المهني المتقدم',
  defaultTitle: 'أكاديمية الأصالة | للتدريب والتطوير المهني',
  defaultDescription: 'أكاديمية الأصالة هي منصة رائدة في تقديم الدورات التدريبية المعتمدة والدبلومات المهنية والورش التفاعلية المباشرة.',
  contactEmail: 'info@asala-academy.com',
  contactPhone: '+966 50 000 0000',
  address: 'الرياض، المملكة العربية السعودية'
};
