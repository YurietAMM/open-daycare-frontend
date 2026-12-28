import { Routes } from '@angular/router';
import { ActivateAccountPage } from './features/auth/activate-account-page/activate-account-page';
import { LoginPage } from './features/auth/login-page/login-page';
import { ChildProfilePage } from './features/children/child-profile-page/child-profile-page';
import { ChildrenPage } from './features/children/children-page/children-page';
import { FeedPage } from './features/feed/feed-page/feed-page';
import { MainShell } from './layout/main-shell/main-shell';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPage,
  },
  {
    path: 'activar-cuenta',
    component: ActivateAccountPage,
  },
  {
    path: '',
    component: MainShell,
    children: [
      {
        path: '',
        component: FeedPage,
      },
      {
        path: 'ninos',
        component: ChildrenPage,
      },
      {
        path: 'ninos/:id',
        component: ChildProfilePage,
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
