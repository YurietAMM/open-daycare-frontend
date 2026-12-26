import { TestBed } from '@angular/core/testing';
import { FeedPage } from './feed-page';

describe('FeedPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedPage],
    }).compileComponents();
  });

  it('should render greeting, composer placeholder and section divider', async () => {
    const fixture = TestBed.createComponent(FeedPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.feed-eyebrow')?.textContent?.trim()).toBe(
      'GUARDERÍA · SALA SOLES',
    );
    expect(compiled.querySelector('.feed-greeting')?.textContent?.trim()).toBe('Buenas, Caro');
    expect(compiled.querySelector('.feed-summary')?.textContent?.trim()).toBe(
      '12 niños · martes 17 jun',
    );
    expect(compiled.querySelector('.composer-placeholder')?.textContent?.trim()).toBe(
      'Compartí un momento…',
    );
    expect(compiled.querySelector('.section-label')?.textContent?.trim()).toBe('PUBLICADO HOY');
  });

  it('should render the 3 mock feed posts in order', async () => {
    const fixture = TestBed.createComponent(FeedPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = Array.from(compiled.querySelectorAll('app-feed-post-card'));

    expect(cards).toHaveLength(3);
    expect(cards.map((card) => card.querySelector('.badge-label')?.textContent?.trim())).toEqual([
      'LOGRO',
      'ACTIVIDAD',
      'ANUNCIO',
    ]);
  });
});
