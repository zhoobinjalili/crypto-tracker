import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'crypto-list', pathMatch: 'full' },
  {
    path: 'crypto-list',
    loadComponent: () => import('./features/components/list/list').then((m) => m.CryptoList),
  },
  {
    path: 'crypto-list/:id',
    loadComponent: () => import('./features/components/detail/detail').then((m) => m.CryptoDetail),
  },
  { path: '**', redirectTo: 'crypto-list' },
];
