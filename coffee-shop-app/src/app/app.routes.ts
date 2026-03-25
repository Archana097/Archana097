import { Routes } from '@angular/router';
import { Cart } from './features/cart/cart';
import { OrderList } from './features/order/order-list/order-list';
import { Payment } from './features/payment/paymentcomponent/payment';

export const routes: Routes = [
{
     path: '',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.Login)
  },   
  {  path: 'auth',
    loadComponent: () =>
      import('./features/auth/register/register')
        .then(m => m.Register)
  }, 
  { 
    path: 'menu',
    loadComponent: () =>
      import('./features/menu/menu-list/menu-list')
        .then(m => m.MenuList)
  },
  {
    path: 'add-product',
    loadComponent: () =>
      import('./features/menu/add-product/add-product')
        .then(m => m.AddProduct)
  },
  { path: 'cart', component: Cart },
  { path: 'orders', component: OrderList },
  { path: 'payment', component: Payment },
  { path: '', redirectTo: 'auth', pathMatch: 'full' }
];// ✅ Default route
