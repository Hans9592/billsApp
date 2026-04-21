import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { Home } from './pages/home/home';
import { Bills } from './pages/bills/bills';
import { Income } from './pages/income/income';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Home,
        pathMatch: 'full',
      },
      {
        path: 'bills',
        component: Bills,
      },
      {
        path: 'incomes',
        component: Income
      },
      {
        path: '**',
        redirectTo: ''
      }
    ]
  }
];
