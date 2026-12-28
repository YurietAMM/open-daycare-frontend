import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CLASSROOM_PROFILE } from '../../data/feed.mock';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-main-shell',
  imports: [RouterLink, RouterOutlet, Sidebar],
  templateUrl: './main-shell.html',
  styleUrl: './main-shell.css',
})
export class MainShell {
  protected readonly profile = CLASSROOM_PROFILE;
  protected readonly isSidebarCollapsed = signal(false);
  protected readonly isMobileDrawerOpen = signal(false);

  protected handleSidebarToggle(): void {
    if (this.isMobileDrawerOpen()) {
      this.isMobileDrawerOpen.set(false);
      return;
    }

    this.isSidebarCollapsed.update((currentState) => !currentState);
  }

  protected expandDesktopSidebar(): void {
    this.isSidebarCollapsed.set(false);
  }

  protected openMobileDrawer(): void {
    this.isMobileDrawerOpen.set(true);
  }

  protected closeMobileDrawer(): void {
    this.isMobileDrawerOpen.set(false);
  }
}
