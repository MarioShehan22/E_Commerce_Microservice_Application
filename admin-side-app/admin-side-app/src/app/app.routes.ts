import { Routes }       from '@angular/router';
import { AuthGuard,
  AdminGuard }   from './components/guards/auth.guard';

export const routes: Routes = [

  // ✅ Default redirect
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      },
      {
        path: 'login',
        loadComponent: () =>
          import('../app/components/dashboard/auth/login/login.component')
            .then(m => m.LoginComponent),
        title: 'Login | E-Com Store'
      },
      {
        path: 'signup',
        loadComponent: () =>
          import('../app/components/dashboard/auth/signup/signup.component')
            .then(m => m.SignupComponent),
        title: 'Sign Up | E-Com Store'
      }
    ]
  },

  {
    path: 'dashboard',
    canActivate: [AuthGuard],           // ✅ must be logged in
    loadComponent: () =>
      import('./components/dashboard/dashboard/dashboard.component')
        .then(m => m.DashboardComponent),
    children: [

      // Default redirect
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },

      // ✅ Home — all logged in users
      {
        path: 'home',
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/home/home-default/home-default.component')
            .then(m => m.HomeDefaultComponent),
        title: 'Home | Dashboard'
      },

      // ✅ Cart — all logged in users
      {
        path: 'cart',
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/cart/cart-default/cart-default.component')
            .then(m => m.CartDefaultComponent),
        title: 'Cart | Dashboard'
      },

      // ✅ Reviews — all logged in users
      {
        path: 'review',
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/review/review-default/review-default.component')
            .then(m => m.ReviewDefaultComponent),
        title: 'Reviews | Dashboard'
      },

      // ✅ Customers — admin only
      {
        path: 'customer',
        canActivate: [AdminGuard],      // ✅ admin only
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/customer/customer-default/customer-default.component')
            .then(m => m.CustomerDefaultComponent),
        title: 'Customers | Dashboard'
      },
      {
        path: 'order',
        canActivate: [AdminGuard],
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/order/order-default/order-default.component')
            .then(m => m.OrderDefaultComponent),
        title: 'Orders | Dashboard'
      },
      // ✅ Category — admin only
      {
        path: 'category',
        canActivate: [AdminGuard],
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/category/category-default/category-default.component')
            .then(m => m.CategoryDefaultComponent),
        title: 'Categories | Dashboard'
      },

      // ✅ Discount — admin only
      {
        path: 'discount',
        canActivate: [AdminGuard],
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/discount/discount-default/discount-default.component')
            .then(m => m.DiscountDefaultComponent),
        title: 'Discounts | Dashboard'
      },

      // ✅ Product — admin only
      {
        path: 'product',
        canActivate: [AdminGuard],
        loadComponent: () =>
          import('./components/dashboard/dashboard/inner-items/product/product-default/product-default.component')
            .then(m => m.ProductDefaultComponent),
        title: 'Products | Dashboard'
      },

      // ✅ Unknown dashboard path
      {
        path: '**',
        redirectTo: 'home'
      }
    ]
  },

  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found.component')
        .then(m => m.NotFoundComponent),
    title: '404 | Page Not Found'
  }
];
