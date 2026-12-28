import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ChildrenPage } from './children-page';

describe('ChildrenPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildrenPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render header, 8 mock children and initial count', async () => {
    const fixture = TestBed.createComponent(ChildrenPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.children-eyebrow')?.textContent?.trim()).toBe('GESTIÓN');
    expect(compiled.querySelector('.children-title')?.textContent?.trim()).toBe('Niños');
    expect(compiled.querySelector('.add-child-btn')?.textContent?.trim()).toBe('Agregar niño');
    expect(compiled.querySelector('.room-label')?.textContent?.trim()).toBe('SALA SOLES');
    expect(compiled.querySelector('.room-count')?.textContent?.trim()).toBe('8 niños');
    expect(compiled.querySelectorAll('app-child-card')).toHaveLength(8);
  });

  it('should filter children case-insensitively and accent-insensitively', async () => {
    const fixture = TestBed.createComponent(ChildrenPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const searchInput = compiled.querySelector('.search-input') as HTMLInputElement;

    searchInput.value = 'sofia';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(compiled.querySelectorAll('app-child-card')).toHaveLength(1);
    expect(compiled.querySelector('.child-name')?.textContent?.trim()).toBe('Sofía Méndez');
    expect(compiled.querySelector('.room-count')?.textContent?.trim()).toBe('1 niño');
  });

  it('should show empty state and 0 niños when search has no matches', async () => {
    const fixture = TestBed.createComponent(ChildrenPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const searchInput = compiled.querySelector('.search-input') as HTMLInputElement;

    searchInput.value = 'zzzz';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(compiled.querySelectorAll('app-child-card')).toHaveLength(0);
    expect(compiled.querySelector('.room-count')?.textContent?.trim()).toBe('0 niños');
    expect(compiled.querySelector('.empty-state-title')?.textContent?.trim()).toBe(
      'No se encontraron niños',
    );
  });
});
