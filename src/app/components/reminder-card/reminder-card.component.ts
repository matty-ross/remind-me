import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonBadge, IonCard, IonCardContent, IonCardHeader, IonRouterLink } from '@ionic/angular';

import type { Reminder } from '../../models/reminder';

@Component({
  selector: 'app-reminder-card',
  templateUrl: './reminder-card.component.html',
  styleUrls: ['./reminder-card.component.scss'],
  imports: [IonCard, IonCardContent, IonBadge, IonCardHeader, IonRouterLink, RouterLink],
})
export class ReminderCardComponent {
  readonly reminder = input.required<Reminder>();
  readonly cardClickNavigateUrl = input.required<string>();
}
