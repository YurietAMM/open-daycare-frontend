import { Routes } from '@angular/router';
import { ChildProfilePage } from './features/children/child-profile-page/child-profile-page';
import { ChildrenPage } from './features/children/children-page/children-page';
import { FeedPage } from './features/feed/feed-page/feed-page';
import { MainShell } from './layout/main-shell/main-shell';

export const routes: Routes = [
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
