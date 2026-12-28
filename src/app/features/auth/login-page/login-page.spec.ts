import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../../app.routes';
import { LoginPage } from './login-page';

describe('LoginPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render the login screen without role selector options', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const pageText = compiled.textContent ?? '';

    expect(compiled.querySelector('.form-heading')?.textContent?.trim()).toBe('Iniciar sesión');
    expect(pageText).not.toContain('INGRESO COMO');
    expect(pageText).not.toContain('Personal');
    expect(pageText).not.toContain('Familia');
  });

  it('should allow editing email and password inputs without validation errors', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const emailInput = compiled.querySelector('#login-email') as HTMLInputElement;
    const passwordInput = compiled.querySelector('#login-password') as HTMLInputElement;

    expect(emailInput.value).toBe('caro@opendaycare.com');
    expect(passwordInput.placeholder).toBe('••••••••');

    emailInput.value = 'otra.cuenta@opendaycare.com';
    emailInput.dispatchEvent(new Event('input'));
    passwordInput.value = 'clave-secreta';
    passwordInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(emailInput.value).toBe('otra.cuenta@opendaycare.com');
    expect(passwordInput.value).toBe('clave-secreta');
  });

  it('should navigate to / when clicking either the desktop or mobile sun icon', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/login');

    const fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const desktopSunLink = compiled.querySelector('a.hero-brand-icon') as HTMLAnchorElement;
    desktopSunLink.click();
    await fixture.whenStable();
    expect(router.url).toBe('/');

    await router.navigateByUrl('/login');
    fixture.detectChanges();

    const mobileSunLink = compiled.querySelector('a.mobile-brand-icon') as HTMLAnchorElement;
    mobileSunLink.click();
    await fixture.whenStable();
    expect(router.url).toBe('/');
  });

  it('should navigate to /activar-cuenta from invite link and keep action buttons inert', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/login');

    const fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const forgotButton = compiled.querySelector('button.forgot-link') as HTMLButtonElement;
    const submitButton = compiled.querySelector('button.submit-btn') as HTMLButtonElement;

    expect(forgotButton.type).toBe('button');
    expect(submitButton.type).toBe('button');

    forgotButton.click();
    submitButton.click();
    await fixture.whenStable();
    expect(router.url).toBe('/login');

    const inviteLink = compiled.querySelector('a.invite-link') as HTMLAnchorElement;
    inviteLink.click();
    await fixture.whenStable();
    expect(router.url).toBe('/activar-cuenta');
  });
});
