import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CartComponent } from './pages/cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: 'home' }
];
