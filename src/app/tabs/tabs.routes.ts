import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'reminders',
        loadComponent: () => import('../pages/reminders/reminders.page').then((m) => m.RemindersPage),
      },
      {
        path: 'settings',
        loadComponent: () => import('../pages/settings/settings.page').then((m) => m.SettingsPage),
      },
      {
        path: '',
        redirectTo: '/reminders',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/reminders',
    pathMatch: 'full',
  },
];
