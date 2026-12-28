import { Component, computed, signal } from '@angular/core';
import { CHILDREN_MOCK } from '../../../data/children.mock';
import { ChildCard } from '../child-card/child-card';

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

@Component({
  selector: 'app-children-page',
  imports: [ChildCard],
  templateUrl: './children-page.html',
  styleUrl: './children-page.css',
})
export class ChildrenPage {
  protected readonly searchQuery = signal('');
  protected readonly allChildren = CHILDREN_MOCK;

  protected readonly filteredChildren = computed(() => {
    const normalizedQuery = normalizeSearchText(this.searchQuery());

    if (!normalizedQuery) {
      return this.allChildren;
    }

    return this.allChildren.filter((child) =>
      normalizeSearchText(child.fullName).includes(normalizedQuery),
    );
  });

  protected readonly childrenCountLabel = computed(() => {
    const count = this.filteredChildren().length;
    return count === 1 ? '1 niño' : `${count} niños`;
  });

  protected updateSearchQuery(event: Event): void {
    const inputElement = event.target as HTMLInputElement | null;
    this.searchQuery.set(inputElement?.value ?? '');
  }
}
