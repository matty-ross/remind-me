import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'reminders-day/:date',
    loadComponent: () => import('./pages/reminders-day/reminders-day.page').then((m) => m.RemindersDayPage),
  },
  {
    path: 'reminder-create/:date',
    loadComponent: () => import('./pages/reminder-create/reminder-create.page').then((m) => m.ReminderCreatePage),
  },
  {
    path: 'reminder-detail/:id',
    loadComponent: () => import('./pages/reminder-detail/reminder-detail.page').then((m) => m.ReminderDetailPage),
  },
];
