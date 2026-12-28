import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LOGIN_PAGE_CONTENT } from '../../../data/auth.mock';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  protected readonly content = LOGIN_PAGE_CONTENT;
  protected readonly email = signal(this.content.defaultEmail);
  protected readonly password = signal('');

  protected updateEmail(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.email.set(inputElement.value);
  }

  protected updatePassword(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.password.set(inputElement.value);
  }
}
