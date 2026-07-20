import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard';
import { TransactionList } from './features/transactions/transaction-list/transaction-list';
import { AddTransaction } from './features/transactions/add-transaction/add-transaction';
import { EditTransaction } from './features/transactions/edit-transaction/edit-transaction';
import { Budget } from './features/budget/budget';
import { Analytics } from './features/analytics/analytics';
import { Report } from './pages/report/report';
import { authGuard } from './core/guards/auth.guard';
import { loginGuard } from './core/guards/login.guard';
import { Register } from './features/auth/register/register';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login,
    canActivate: [loginGuard]
  },
  {
    path: 'register',
    component: Register,
    canActivate: [loginGuard]
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  {
    path: 'transactions',
    component: TransactionList,
    canActivate: [authGuard]
  },
  {
    path: 'transactions/add',
    component: AddTransaction,
    canActivate: [authGuard]
  },
  {
    path: 'transactions/edit/:id',
    component: EditTransaction,
    canActivate: [authGuard]
  },
  {
    path: 'budget',
    component: Budget,
    canActivate: [authGuard]
  },
  {
    path: 'analytics',
    component: Analytics,
    canActivate: [authGuard]
  },
  {
    path: 'report',
    component: Report,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  },
];