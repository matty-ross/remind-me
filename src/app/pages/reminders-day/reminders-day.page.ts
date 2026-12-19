import { CommonModule } from '@angular/common';
import { Component, inject, type OnInit } from '@angular/core';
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
  private readonly route = inject(ActivatedRoute);
  private readonly reminderService = inject(ReminderService);
  date!: Date;

  constructor() {
    addIcons({ add });
  }

  ngOnInit(): void {
    const dateParam = this.route.snapshot.params['date'];
    this.date = dateParam ? new Date(dateParam) : new Date();

    this.reminderService.initialize();
  }
}
