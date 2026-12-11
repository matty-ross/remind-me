import { CommonModule } from '@angular/common';
import { Component, inject, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonHeader, IonItem, IonList, IonSpinner, IonTitle, IonToolbar } from '@ionic/angular';

import { ReminderCardComponent } from '../components/reminder-card/reminder-card.component';
import { ReminderService } from '../services/reminder.service';

@Component({
  selector: 'app-reminders-day',
  templateUrl: './reminders-day.page.html',
  styleUrls: ['./reminders-day.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonSpinner, CommonModule, FormsModule, ReminderCardComponent],
})
export class RemindersDayPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly reminderService = inject(ReminderService);
  date?: Date;

  ngOnInit(): void {
    const dateParam = this.route.snapshot.params['date'];
    this.date = dateParam ? new Date(dateParam) : new Date();

    this.reminderService.initialize();
  }
}
