import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CHILDREN_MOCK } from '../../../data/children.mock';
import { ChildCard } from './child-card';

describe('ChildCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render child details, link to /ninos/:id and display badge when present', async () => {
    const fixture = TestBed.createComponent(ChildCard);
    fixture.componentRef.setInput('child', CHILDREN_MOCK[0]);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const cardLink = compiled.querySelector('a.child-card') as HTMLAnchorElement;

    expect(cardLink.getAttribute('href')).toBe('/ninos/1');
    expect(compiled.querySelector('.child-avatar')?.textContent?.trim()).toBe('M');
    expect(compiled.querySelector('.child-name')?.textContent?.trim()).toBe('Mateo Fernández');
    expect(compiled.querySelector('.child-summary')?.textContent?.trim()).toBe(
      '3 años · 2 padres vinculados',
    );
    expect(compiled.querySelector('.child-badge')?.textContent?.trim()).toBe('MANÍ');
    expect(compiled.querySelector('.child-chevron')).toBeNull();
  });

  it('should render chevron icon when child has no badge', async () => {
    const fixture = TestBed.createComponent(ChildCard);
    fixture.componentRef.setInput('child', CHILDREN_MOCK[1]);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.child-badge')).toBeNull();
    expect(compiled.querySelector('.child-chevron')).not.toBeNull();
  });
});
