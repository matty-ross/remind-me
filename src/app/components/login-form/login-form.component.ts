import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton } from '@ionic/angular';

import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss'],
  imports: [IonInput, IonButton, FormsModule],
})
export class LoginFormComponent {
  private readonly accountService = inject(AccountService);
  private readonly busyState = signal<boolean>(false);
  readonly busy = this.busyState.asReadonly();

  register = false;
  email = '';
  password = '';

  toggleRegister(): void {
    this.register = !this.register;
  }

  async onSubmit(): Promise<void> {
    const email = this.email.trim();
    const password = this.password;

    if (!email || !password) {
      return;
    }

    this.busyState.set(true);

    try {
      if (this.register) {
        await this.accountService.register(email, password);
      } else {
        await this.accountService.login(email, password);
      }
    } catch (error) {
      console.error(error);
    }

    this.busyState.set(false);
  }
}
