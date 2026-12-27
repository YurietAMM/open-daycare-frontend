import { TestBed } from '@angular/core/testing';
import { FEED_POSTS } from '../../../data/feed.mock';
import { FeedPostCard } from './feed-post-card';

describe('FeedPostCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedPostCard],
    }).compileComponents();
  });

  it('should render post metadata, category badge and counts', async () => {
    const fixture = TestBed.createComponent(FeedPostCard);
    fixture.componentRef.setInput('post', FEED_POSTS[0]);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.post-title')?.textContent?.trim()).toBe('Mateo');
    expect(compiled.querySelector('.badge-label')?.textContent?.trim()).toBe('LOGRO');
    expect(compiled.querySelector('.category-badge')?.classList.contains('badge-logro')).toBe(true);
    expect(compiled.querySelector('.photo-placeholder')).toBeNull();
    expect(compiled.querySelector('.reaction-like')?.textContent?.trim()).toBe('3');
    expect(compiled.querySelector('.reaction-comment')?.textContent?.trim()).toBe('1');
  });

  it('should render photo placeholder when post includes photo metadata', async () => {
    const fixture = TestBed.createComponent(FeedPostCard);
    fixture.componentRef.setInput('post', FEED_POSTS[1]);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.photo-placeholder')).not.toBeNull();
    expect(compiled.querySelector('.photo-caption')?.textContent?.trim()).toBe(
      'Foto · pintando con témperas',
    );
    expect(compiled.querySelector('.category-badge')?.classList.contains('badge-actividad')).toBe(
      true,
    );
  });

  it('should render megaphone avatar for announcement posts', async () => {
    const fixture = TestBed.createComponent(FeedPostCard);
    fixture.componentRef.setInput('post', FEED_POSTS[2]);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.post-avatar svg')).not.toBeNull();
    expect(compiled.querySelector('.badge-label')?.textContent?.trim()).toBe('ANUNCIO');
    expect(compiled.querySelector('.category-badge')?.classList.contains('badge-anuncio')).toBe(
      true,
    );
  });
});
