import { Component, input } from '@angular/core';
import { FeedPost } from '../../../models/feed.model';

@Component({
  selector: 'app-feed-post-card',
  templateUrl: './feed-post-card.html',
  styleUrl: './feed-post-card.css',
})
export class FeedPostCard {
  readonly post = input.required<FeedPost>();
}
