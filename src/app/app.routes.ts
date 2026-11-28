import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { userGuard } from './core/guards/user-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Auth pages (login / register)
  {
    path: '',
    canActivate: [userGuard],
    loadComponent: () =>
      import('./core/layouts/auth-layout/auth-layout.componant').then(
        (m) => m.AuthLayoutComponant
      ),
    children: [
      {
        path: 'login',
        title: 'Login',
        loadComponent: () =>
          import('./core/auth/Login/login/login.componant').then(
            (m) => m.LoginComponant
          ),
      },
      {
        path: 'register',
        title: 'Register',
        loadComponent: () =>
          import('./core/auth/Register/register/register.componant').then(
            (m) => m.RegisterComponant
          ),
      },
    ],
  },

  // Main app (protected)
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./core/layouts/main-layout/main-layout.componant').then(
        (m) => m.MainLayoutComponant
      ),
    children: [
      {
        path: 'home',
        title: 'Home',
        loadComponent: () =>
          import('./features/home/home.componant').then((m) => m.HomeComponant),
      },
      {
        path: 'products',
        title: 'Products',
        loadComponent: () =>
          import('./features/products/products.componant').then(
            (m) => m.ProductsComponant
          ),
      },
      {
        path: 'brands',
        title: 'Brands',
        loadComponent: () =>
          import('./features/brands/brands.componant').then(
            (m) => m.BrandsComponant
          ),
      },
      {
        path: 'categories',
        title: 'Categories',
        loadComponent: () =>
          import('./features/categories/categories.componant').then(
            (m) => m.CategoriesComponant
          ),
      },
      {
        path: 'cart',
        title: 'Cart',
        loadComponent: () =>
          import('./features/cart/cart.componant').then((m) => m.CartComponant),
      },
      {
        path: 'checkout/:id',
        title: 'Checkout',
        loadComponent: () =>
          import('./features/checkout/checkout.componant').then(
            (m) => m.CheckoutComponant
          ),
      },
      {
        path: 'allorders',
        title: 'Orders',
        loadComponent: () =>
          import('./features/all-orders/all-orders.componant').then(
            (m) => m.AllOrdersComponant
          ),
      },
      {
        path: 'details/:slog/:id',
        title: 'Details',
        loadComponent: () =>
          import('./features/detailes/detailes.componant').then(
            (m) => m.DetailesComponant
          ),
      },
    ],
  },

  // 404
  {
    path: '**',
    title: 'Not Found',
    loadComponent: () =>
      import('./features/notfound/notfound.componant').then(
        (m) => m.NotfoundComponant
      ),
  },
];
