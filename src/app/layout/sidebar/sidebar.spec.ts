import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Component } from '@angular/core';
import { Sidebar } from './sidebar';

@Component({ template: '' })
class DummyRouteComponent {}

describe('Sidebar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        provideRouter([
          { path: '', component: DummyRouteComponent },
          { path: 'ninos', component: DummyRouteComponent },
          { path: 'ninos/:id', component: DummyRouteComponent },
          { path: 'login', component: DummyRouteComponent },
        ]),
      ],
    }).compileComponents();
  });

  it('should render brand, cta button and teacher profile', async () => {
    const fixture = TestBed.createComponent(Sidebar);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.brand-name')?.textContent?.trim()).toBe('OpenDayCare');
    expect(compiled.querySelector('.brand-room')?.textContent?.trim()).toBe('Sala Soles');
    expect(compiled.querySelector('.primary-cta')?.textContent?.trim()).toBe('Nueva publicación');
    expect(compiled.querySelector('.user-name')?.textContent?.trim()).toBe('Caro Giménez');
    expect(compiled.querySelector('.user-role')?.textContent?.trim()).toBe('Maestra · Soles');
  });

  it('should render 2 navigation links and 2 inert buttons with Feed active on /', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(Sidebar);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const navItems = Array.from(compiled.querySelectorAll<HTMLElement>('.nav-item'));

    expect(navItems).toHaveLength(4);
    expect(navItems.map((navItem) => navItem.textContent?.trim())).toEqual([
      'Feed',
      'Niños',
      'Avisos',
      'Mi cuenta',
    ]);
    expect(navItems[0].tagName).toBe('A');
    expect(navItems[1].tagName).toBe('A');
    expect(navItems[2].tagName).toBe('BUTTON');
    expect(navItems[3].tagName).toBe('BUTTON');

    expect(navItems[0].classList.contains('nav-item-active')).toBe(true);
    expect(navItems[0].getAttribute('aria-current')).toBe('page');
    expect(
      navItems.slice(1).every((navItem) => !navItem.classList.contains('nav-item-active')),
    ).toBe(true);
  });

  it('should keep Niños active on both /ninos and /ninos/:id', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(Sidebar);
    const compiled = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/ninos');
    fixture.detectChanges();
    await fixture.whenStable();

    let navItems = Array.from(compiled.querySelectorAll<HTMLElement>('.nav-item'));
    expect(navItems[0].classList.contains('nav-item-active')).toBe(false);
    expect(navItems[1].classList.contains('nav-item-active')).toBe(true);
    expect(navItems[1].getAttribute('aria-current')).toBe('page');

    await router.navigateByUrl('/ninos/2');
    fixture.detectChanges();
    await fixture.whenStable();

    navItems = Array.from(compiled.querySelectorAll<HTMLElement>('.nav-item'));
    expect(navItems[0].classList.contains('nav-item-active')).toBe(false);
    expect(navItems[1].classList.contains('nav-item-active')).toBe(true);
    expect(navItems[1].getAttribute('aria-current')).toBe('page');
  });

  it('should emit toggleCollapse when clicking the sidebar hamburger button', async () => {
    const fixture = TestBed.createComponent(Sidebar);
    let emitted = false;
    fixture.componentInstance.toggleCollapse.subscribe(() => {
      emitted = true;
    });

    await fixture.whenStable();
    const toggleButton = fixture.nativeElement.querySelector(
      '.sidebar-toggle-btn',
    ) as HTMLButtonElement;
    toggleButton.click();

    expect(emitted).toBe(true);
  });

  it('should emit navigateItem when clicking a route link', async () => {
    const fixture = TestBed.createComponent(Sidebar);
    let emitted = false;
    fixture.componentInstance.navigateItem.subscribe(() => {
      emitted = true;
    });

    await fixture.whenStable();
    const childrenLink = fixture.nativeElement.querySelectorAll('a.nav-item')[1] as HTMLAnchorElement;
    childrenLink.click();

    expect(emitted).toBe(true);
  });

  it('should apply host classes for collapsed and mobileOpen inputs', async () => {
    const fixture = TestBed.createComponent(Sidebar);
    fixture.componentRef.setInput('collapsed', true);
    fixture.componentRef.setInput('mobileOpen', true);
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    expect(hostElement.classList.contains('is-collapsed')).toBe(true);
    expect(hostElement.classList.contains('is-mobile-open')).toBe(true);
  });

  it('should navigate to /login and emit navigateItem when clicking the sun icon', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(Sidebar);
    let emitted = false;
    fixture.componentInstance.navigateItem.subscribe(() => {
      emitted = true;
    });

    fixture.detectChanges();
    await fixture.whenStable();

    const sunLink = fixture.nativeElement.querySelector('a.brand-icon') as HTMLAnchorElement;
    expect(sunLink).not.toBeNull();
    sunLink.click();
    await fixture.whenStable();

    expect(emitted).toBe(true);
    expect(router.url).toBe('/login');
  });

  it('should keep the logout button inert', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(Sidebar);
    fixture.detectChanges();
    await fixture.whenStable();

    const logoutButton = fixture.nativeElement.querySelector(
      'button.logout-btn',
    ) as HTMLButtonElement;
    expect(logoutButton.type).toBe('button');
    logoutButton.click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
  });
});
