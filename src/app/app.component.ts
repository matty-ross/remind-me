import { Component, inject } from '@angular/core';
import { IonApp, IonRouterOutlet, IonContent, IonSpinner } from '@ionic/angular';

import { LoginFormComponent } from './components/login-form/login-form.component';
import { AccountService } from './services/account.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [IonApp, IonRouterOutlet, LoginFormComponent, IonContent, IonSpinner],
})
export class AppComponent {
  readonly accountService = inject(AccountService);
}
