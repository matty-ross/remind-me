import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton, IonText } from '@ionic/angular';
import { FirebaseError } from 'firebase/app';

import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss'],
  imports: [IonInput, IonButton, FormsModule, IonText],
})
export class LoginFormComponent {
  private readonly accountService = inject(AccountService);
  private readonly busyState = signal<boolean>(false);
  private readonly errorMessageState = signal<string>('');
  readonly busy = this.busyState.asReadonly();
  readonly errorMessage = this.errorMessageState.asReadonly();

  register = false;
  email = '';
  password = '';

  toggleRegister(): void {
    this.register = !this.register;
    this.errorMessageState.set('');
  }

  async onSubmit(): Promise<void> {
    const email = this.email.trim();
    const password = this.password;

    if (!email || !password) {
      return;
    }

    this.busyState.set(true);
    this.errorMessageState.set('');

    try {
      if (this.register) {
        await this.accountService.register(email, password);
      } else {
        await this.accountService.login(email, password);
      }
    } catch (error) {
      this.errorMessageState.set(this.translateFirebaseError(error));
      console.error(error);
    }

    this.busyState.set(false);
  }

  private translateFirebaseError(error: unknown): string {
    const code = error instanceof FirebaseError ? error.code : '';
    switch (code) {
      case 'auth/invalid-email':
        return 'Invalid email';
      case 'auth/email-already-in-use':
        return 'Email already in use';
      case 'auth/weak-password':
        return 'Weak password';
      case 'auth/network-request-failed':
        return 'Network failure';
    }

    return 'Something went wrong';
  }
}
