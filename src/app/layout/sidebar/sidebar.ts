import { Component } from '@angular/core';
import { CLASSROOM_PROFILE, SIDEBAR_NAV_ITEMS } from '../../data/feed.mock';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  protected readonly profile = CLASSROOM_PROFILE;
  protected readonly navItems = SIDEBAR_NAV_ITEMS;
}
