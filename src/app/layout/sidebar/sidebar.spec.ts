import { TestBed } from '@angular/core/testing';
import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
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

  it('should render 4 navigation items with Feed marked as active', async () => {
    const fixture = TestBed.createComponent(Sidebar);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const navButtons = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.nav-item'));

    expect(navButtons).toHaveLength(4);
    expect(navButtons.map((navButton) => navButton.textContent?.trim())).toEqual([
      'Feed',
      'Niños',
      'Avisos',
      'Mi cuenta',
    ]);
    expect(navButtons[0].classList.contains('nav-item-active')).toBe(true);
    expect(navButtons[0].getAttribute('aria-current')).toBe('page');
    expect(
      navButtons.slice(1).every((navButton) => !navButton.classList.contains('nav-item-active')),
    ).toBe(true);
  });
});
