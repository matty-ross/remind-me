import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { RemindersCalendarComponent } from '../../components/reminders-calendar/reminders-calendar.component';

@Component({
  selector: 'app-reminders',
  templateUrl: 'reminders.page.html',
  styleUrls: ['reminders.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, RemindersCalendarComponent],
})
export class RemindersPage {}
