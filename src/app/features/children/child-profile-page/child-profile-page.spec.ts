import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ChildProfilePage } from './child-profile-page';

describe('ChildProfilePage', () => {
  let paramMapSubject: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    paramMapSubject = new BehaviorSubject(convertToParamMap({ id: '2' }));

    await TestBed.configureTestingModule({
      imports: [ChildProfilePage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: paramMapSubject.asObservable(),
            snapshot: {
              paramMap: paramMapSubject.getValue(),
            },
          },
        },
      ],
    }).compileComponents();
  });

  it('should display the selected child name and keep default profile details', async () => {
    const fixture = TestBed.createComponent(ChildProfilePage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.profile-name')?.textContent?.trim()).toBe('Sofía Méndez');
    expect(compiled.querySelector('.profile-avatar')?.textContent?.trim()).toBe('M');
    expect(compiled.querySelector('.profile-subtitle')?.textContent?.trim()).toBe(
      '3 años · Sala Soles',
    );
    expect(compiled.querySelector('.allergy-title')?.textContent?.trim()).toBe('Alergias y notas');
    expect(compiled.querySelector('.allergy-description')?.textContent?.trim()).toContain(
      'Alergia al maní',
    );

    const detailValues = Array.from(compiled.querySelectorAll('.detail-value')).map((element) =>
      element.textContent?.trim(),
    );
    expect(detailValues).toEqual(['12 mar 2022', 'Soles', 'feb 2025']);

    const parentNames = Array.from(compiled.querySelectorAll('.parent-name')).map((element) =>
      element.textContent?.trim(),
    );
    expect(parentNames).toEqual(['Lucía Fernández', 'Diego Fernández']);
    expect(compiled.querySelector('a.back-link')?.getAttribute('href')).toBe('/ninos');
  });

  it('should display not found state when child id does not exist', async () => {
    paramMapSubject.next(convertToParamMap({ id: '999' }));

    const fixture = TestBed.createComponent(ChildProfilePage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.not-found-title')?.textContent?.trim()).toBe(
      'Niño no encontrado',
    );
    expect(compiled.querySelector('a.not-found-link')?.getAttribute('href')).toBe('/ninos');
    expect(compiled.querySelector('.profile-layout')).toBeNull();
  });
});
