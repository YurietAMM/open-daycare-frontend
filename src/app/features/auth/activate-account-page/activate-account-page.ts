import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ACTIVATE_ACCOUNT_PAGE_CONTENT } from '../../../data/auth.mock';

@Component({
  selector: 'app-activate-account-page',
  imports: [RouterLink],
  templateUrl: './activate-account-page.html',
  styleUrl: './activate-account-page.css',
})
export class ActivateAccountPage {
  protected readonly content = ACTIVATE_ACCOUNT_PAGE_CONTENT;
  protected readonly invitationCode = signal(this.content.defaultInvitationCode);
  protected readonly email = signal(this.content.defaultEmail);
  protected readonly password = signal(this.content.defaultPassword);
  protected readonly isPhotoAuthorized = signal(true);

  protected updateInvitationCode(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.invitationCode.set(inputElement.value);
  }

  protected updateEmail(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.email.set(inputElement.value);
  }

  protected updatePassword(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.password.set(inputElement.value);
  }

  protected togglePhotoAuthorization(): void {
    this.isPhotoAuthorized.update((currentValue) => !currentValue);
  }
}
