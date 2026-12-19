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
  IonItem,
  IonList,
  IonSpinner,
  IonTitle,
  IonToolbar,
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
    IonList,
    IonItem,
    IonSpinner,
    CommonModule,
    FormsModule,
    RouterLink,
    ReminderCardComponent,
  ],
})
export class RemindersDayPage implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  readonly reminderService = inject(ReminderService);
  readonly loadedState = signal<boolean>(false);
  
  date!: DateTime;

  constructor() {
    addIcons({ add });
  }

  async ngOnInit(): Promise<void> {
    await this.reminderService.initialize();
    
    const date = this.activatedRoute.snapshot.params['date'];
    this.date = DateTime.fromFormat(date, 'yyyy-MM-dd');

    this.loadedState.set(true);
  }
}
