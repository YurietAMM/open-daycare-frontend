import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../../app.routes';
import { ActivateAccountPage } from './activate-account-page';

describe('ActivateAccountPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivateAccountPage],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render the activation screen with decorative sun icon and Mateo card', async () => {
    const fixture = TestBed.createComponent(ActivateAccountPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.brand-icon')?.tagName).toBe('DIV');
    expect(compiled.querySelector('.activate-heading')?.textContent?.trim()).toBe(
      'Bienvenida a OpenDayCare',
    );
    expect(compiled.querySelector('.invite-child-name')?.textContent?.trim()).toBe(
      'Mateo · Sala Soles',
    );
  });

  it('should allow editing invitation code, email and password fields', async () => {
    const fixture = TestBed.createComponent(ActivateAccountPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const codeInput = compiled.querySelector('#activate-code') as HTMLInputElement;
    const emailInput = compiled.querySelector('#activate-email') as HTMLInputElement;
    const passwordInput = compiled.querySelector('#activate-password') as HTMLInputElement;

    expect(codeInput.value).toBe('7K4P9');
    expect(emailInput.value).toBe('lucia.fernandez@gmail.com');
    expect(passwordInput.value).toBe('contraseña');

    codeInput.value = '9X2B1';
    codeInput.dispatchEvent(new Event('input'));
    emailInput.value = 'familia@ejemplo.com';
    emailInput.dispatchEvent(new Event('input'));
    passwordInput.value = 'nueva-clave';
    passwordInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(codeInput.value).toBe('9X2B1');
    expect(emailInput.value).toBe('familia@ejemplo.com');
    expect(passwordInput.value).toBe('nueva-clave');
  });

  it('should toggle the photo authorization checkbox visually when clicked', async () => {
    const fixture = TestBed.createComponent(ActivateAccountPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const checkboxInput = compiled.querySelector('.consent-checkbox-input') as HTMLInputElement;
    const checkmark = compiled.querySelector('.consent-checkmark') as HTMLElement;

    expect(checkboxInput.checked).toBe(true);
    expect(checkmark.classList.contains('consent-checkmark-checked')).toBe(true);

    checkboxInput.click();
    fixture.detectChanges();

    expect(checkboxInput.checked).toBe(false);
    expect(checkmark.classList.contains('consent-checkmark-checked')).toBe(false);

    checkboxInput.click();
    fixture.detectChanges();

    expect(checkboxInput.checked).toBe(true);
    expect(checkmark.classList.contains('consent-checkmark-checked')).toBe(true);
  });

  it('should navigate back to /login and keep submit button inert', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/activar-cuenta');

    const fixture = TestBed.createComponent(ActivateAccountPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const submitButton = compiled.querySelector('button.submit-btn') as HTMLButtonElement;
    expect(submitButton.type).toBe('button');
    submitButton.click();
    await fixture.whenStable();
    expect(router.url).toBe('/activar-cuenta');

    const loginLink = compiled.querySelector('a.login-link') as HTMLAnchorElement;
    loginLink.click();
    await fixture.whenStable();
    expect(router.url).toBe('/login');
  });
});
