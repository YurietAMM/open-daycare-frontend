import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CHILD_PROFILE_DEFAULTS, CHILDREN_MOCK } from '../../../data/children.mock';

@Component({
  selector: 'app-child-profile-page',
  imports: [RouterLink],
  templateUrl: './child-profile-page.html',
  styleUrl: './child-profile-page.css',
})
export class ChildProfilePage {
  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly childId = toSignal(
    this.activatedRoute.paramMap.pipe(map((params) => params.get('id'))),
    { initialValue: this.activatedRoute.snapshot.paramMap.get('id') },
  );

  protected readonly profileDefaults = CHILD_PROFILE_DEFAULTS;

  protected readonly selectedChild = computed(() => {
    const currentChildId = this.childId();

    if (!currentChildId) {
      return undefined;
    }

    return CHILDREN_MOCK.find((child) => child.id === currentChildId);
  });
}
