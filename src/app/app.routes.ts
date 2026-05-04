import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { Home } from './pages/home/home';
import { Bills } from './pages/bills/bills';
import { Income } from './pages/income/income';
import { Login } from './pages/login/login';
import { authGuard, authChildGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { featureToggleGuard } from './guards/feature-toggle.guard';
import { canDeactivateGuard } from './guards/can-deactivate.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    canActivateChild: [authChildGuard],
    children: [
      {
        path: '',
        component: Home,
        pathMatch: 'full',
      },
      {
        path: 'bills',
        component: Bills,
        canActivate: [adminGuard, featureToggleGuard],
        canDeactivate: [canDeactivateGuard],
      },
      {
        path: 'incomes',
        component: Income,
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
