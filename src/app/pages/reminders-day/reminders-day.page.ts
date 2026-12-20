import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonProgressBar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { DateTime } from 'luxon';

import { ReminderCardComponent } from '../../components/reminder-card/reminder-card.component';
import { ReminderService } from '../../services/reminder.service';

@Component({
  selector: 'app-reminders-day',
  templateUrl: './reminders-day.page.html',
  styleUrls: ['./reminders-day.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonFab,
    IonFabButton,
    IonIcon,
    CommonModule,
    FormsModule,
    RouterLink,
    ReminderCardComponent,
    IonButtons,
    IonBackButton,
    IonProgressBar,
  ],
})
export class RemindersDayPage implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly busyState = signal<boolean>(false);
  private readonly initializedState = signal<boolean>(false);
  readonly reminderService = inject(ReminderService);
  readonly busy = this.busyState.asReadonly();
  readonly initialized = this.initializedState.asReadonly();

  date!: DateTime;

  constructor() {
    addIcons({ add });
  }

  async ngOnInit(): Promise<void> {
    this.busyState.set(true);

    const date = this.activatedRoute.snapshot.params['date'];
    this.date = DateTime.fromFormat(date, 'yyyy-MM-dd');

    await this.reminderService.initialize();

    this.busyState.set(false);
    this.initializedState.set(true);
  }
}
