import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then(m => m.AboutComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then(m => m.ContactComponent)
  },
  {
    path: 'blog',
    loadComponent: () => import('./features/blog/blog-listing/blog-listing').then(m => m.BlogListingComponent)
  },
  {
    path: 'blog/:id',
    loadComponent: () => import('./features/blog/article-detail/article-detail').then(m => m.ArticleDetailComponent)
  },
  {
    path: 'faq',
    loadComponent: () => import('./features/faq/faq').then(m => m.FaqComponent)
  },
  {
    path: 'reviews',
    loadComponent: () => import('./features/reviews/reviews').then(m => m.ReviewsComponent)
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/terms/terms').then(m => m.TermsComponent)
  },
  {
    path: 'courses',
    loadComponent: () => import('./features/courses/courses-listing/courses-listing').then(m => m.CoursesListingComponent)
  },
  {
    path: 'courses/:id',
    loadComponent: () => import('./features/courses/course-detail/course-detail').then(m => m.CourseDetailComponent)
  },
  {
    path: 'diplomas',
    loadComponent: () => import('./features/diplomas/diplomas-listing/diplomas-listing').then(m => m.DiplomasListingComponent)
  },
  {
    path: 'diplomas/:id',
    loadComponent: () => import('./features/diplomas/diploma-detail/diploma-detail').then(m => m.DiplomaDetailComponent)
  },
  {
    path: 'interactive-courses',
    loadComponent: () => import('./features/interactive-courses/interactive-listing/interactive-listing').then(m => m.InteractiveListingComponent)
  },
  {
    path: 'interactive-courses/:id',
    loadComponent: () => import('./features/interactive-courses/interactive-detail/interactive-detail').then(m => m.InteractiveDetailComponent)
  },
  {
    path: 'community',
    loadComponent: () => import('./features/community/community').then(m => m.CommunityComponent)
  },
  {
    path: 'webinars',
    loadComponent: () => import('./features/webinars/webinars').then(m => m.WebinarsComponent)
  },
  {
    path: 'instructors',
    loadComponent: () => import('./features/instructors/instructors-listing/instructors-listing').then(m => m.InstructorsListingComponent)
  },
  {
    path: 'instructors/:id',
    loadComponent: () => import('./features/instructors/instructor-profile/instructor-profile').then(m => m.InstructorProfileComponent)
  },
  {
    path: 'auth',
    loadComponent: () => import('./features/auth/auth').then(m => m.AuthComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile').then(m => m.ProfileComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart').then(m => m.CartComponent)
  },
  {
    path: 'certificate',
    loadComponent: () => import('./features/certificate/certificate').then(m => m.CertificateComponent)
  },
  {
    path: 'b2b',
    loadComponent: () => import('./features/b2b/b2b').then(m => m.B2bComponent)
  },
  {
    path: 'search',
    loadComponent: () => import('./features/search-results/search-results').then(m => m.SearchResultsComponent)
  },
  {
    path: '404',
    loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFoundComponent)
  },
  {
    path: '**',
    redirectTo: '404'
  }
];
