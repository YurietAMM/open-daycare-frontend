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

  it('should render MainShell and Sidebar on / and /ninos', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('app-main-shell')).not.toBeNull();
    expect(compiled.querySelector('app-sidebar')).not.toBeNull();

    await router.navigateByUrl('/ninos');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('app-main-shell')).not.toBeNull();
    expect(compiled.querySelector('app-sidebar')).not.toBeNull();
  });

  it('should render /login and /activar-cuenta without MainShell or Sidebar', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/login');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('app-login-page')).not.toBeNull();
    expect(compiled.querySelector('app-main-shell')).toBeNull();
    expect(compiled.querySelector('app-sidebar')).toBeNull();

    await router.navigateByUrl('/activar-cuenta');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('app-activate-account-page')).not.toBeNull();
    expect(compiled.querySelector('app-main-shell')).toBeNull();
    expect(compiled.querySelector('app-sidebar')).toBeNull();
  });
});
