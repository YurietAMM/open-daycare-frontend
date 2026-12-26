import { Routes } from '@angular/router';
import { FeedPage } from './features/feed/feed-page/feed-page';

export const routes: Routes = [
  {
    path: '',
    component: FeedPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
