import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the sidebar and main router outlet shell', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-sidebar')).not.toBeNull();
    expect(compiled.querySelector('main.app-main router-outlet')).not.toBeNull();
  });

  it('should collapse and restore the desktop sidebar via hamburger buttons', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.desktop-expand-btn')).toBeNull();

    const collapseButton = compiled.querySelector('.sidebar-toggle-btn') as HTMLButtonElement;
    collapseButton.click();
    fixture.detectChanges();

    expect(compiled.querySelector('app-sidebar')?.classList.contains('is-collapsed')).toBe(true);
    const expandButton = compiled.querySelector('.desktop-expand-btn') as HTMLButtonElement;
    expect(expandButton).not.toBeNull();

    expandButton.click();
    fixture.detectChanges();

    expect(compiled.querySelector('app-sidebar')?.classList.contains('is-collapsed')).toBe(false);
    expect(compiled.querySelector('.desktop-expand-btn')).toBeNull();
  });

  it('should open and close the mobile drawer via backdrop and sidebar navigation', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const menuTriggerButton = compiled.querySelector('.menu-trigger-btn') as HTMLButtonElement;
    menuTriggerButton.click();
    fixture.detectChanges();

    expect(compiled.querySelector('app-sidebar')?.classList.contains('is-mobile-open')).toBe(true);
    const backdrop = compiled.querySelector('.sidebar-backdrop') as HTMLElement;
    expect(backdrop).not.toBeNull();

    backdrop.click();
    fixture.detectChanges();

    expect(compiled.querySelector('app-sidebar')?.classList.contains('is-mobile-open')).toBe(false);
    expect(compiled.querySelector('.sidebar-backdrop')).toBeNull();

    menuTriggerButton.click();
    fixture.detectChanges();

    const childrenLink = compiled.querySelectorAll('a.nav-item')[1] as HTMLAnchorElement;
    childrenLink.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(router.url).toBe('/ninos');
    expect(compiled.querySelector('app-sidebar')?.classList.contains('is-mobile-open')).toBe(false);
  });
});
