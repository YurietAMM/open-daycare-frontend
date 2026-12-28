import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CLASSROOM_PROFILE } from './data/feed.mock';
import { Sidebar } from './layout/sidebar/sidebar';

@Component({
  imports: [RouterOutlet, Sidebar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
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
