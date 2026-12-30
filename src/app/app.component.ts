import { Component, inject } from '@angular/core';
import { IonApp, IonRouterOutlet, IonContent } from '@ionic/angular';

import { LoginFormComponent } from './components/login-form/login-form.component';
import { AccountService } from './services/account.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, LoginFormComponent, IonContent],
})
export class AppComponent {
  readonly accountService = inject(AccountService);
}
