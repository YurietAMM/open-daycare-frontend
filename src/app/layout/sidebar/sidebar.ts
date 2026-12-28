import { NgTemplateOutlet } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CLASSROOM_PROFILE, SIDEBAR_NAV_ITEMS } from '../../data/feed.mock';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  host: {
    '[class.is-collapsed]': 'collapsed()',
    '[class.is-mobile-open]': 'mobileOpen()',
  },
})
export class Sidebar {
  readonly collapsed = input(false);
  readonly mobileOpen = input(false);

  readonly toggleCollapse = output<void>();
  readonly navigateItem = output<void>();

  protected readonly profile = CLASSROOM_PROFILE;
  protected readonly navItems = SIDEBAR_NAV_ITEMS;
}
