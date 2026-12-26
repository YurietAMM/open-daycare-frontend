import { Component } from '@angular/core';
import { CLASSROOM_PROFILE, FEED_POSTS } from '../../../data/feed.mock';
import { FeedPostCard } from '../feed-post-card/feed-post-card';

@Component({
  selector: 'app-feed-page',
  imports: [FeedPostCard],
  templateUrl: './feed-page.html',
  styleUrl: './feed-page.css',
})
export class FeedPage {
  protected readonly profile = CLASSROOM_PROFILE;
  protected readonly posts = FEED_POSTS;
}
