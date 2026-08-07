export interface NavItem {
  label: string;
  route: string;
  icon?: string;
  badge?: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', route: '/' },
  { label: 'عن الأكاديمية', route: '/about' },
  { label: 'الدورات التدريبية', route: '/courses' },
  { label: 'الدبلومات', route: '/diplomas' },
  { label: 'الورش التفاعلية', route: '/interactive-courses', badge: 'مباشر' },
  { label: 'المدونة', route: '/blog' },
  { label: 'تواصل معنا', route: '/contact' }
];
