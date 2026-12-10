import { CommonModule } from '@angular/common';
import { Component, inject, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonHeader, IonItem, IonList, IonTitle, IonToolbar } from '@ionic/angular';

import { ReminderCardComponent } from '../components/reminder-card/reminder-card.component';
import type { Reminder } from '../models/reminder';

@Component({
  selector: 'app-reminders-day',
  templateUrl: './reminders-day.page.html',
  styleUrls: ['./reminders-day.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, CommonModule, FormsModule, ReminderCardComponent],
})
export class RemindersDayPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  date?: string;
  reminders: Reminder[] = []; // TODO: This is just for testing.

  ngOnInit(): void {
    const dateParam = this.route.snapshot.params['date'];
    const date = dateParam ? new Date(dateParam) : new Date();
    
    this.date = date.toLocaleDateString('sk');

    // TODO: This is just for testing.
    for (let i = 0; i < 100; ++i) {
      this.reminders.push({
        id: crypto.randomUUID(),
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dapibus.',
        remindAt: new Date('2026-12-10 7:00'),
      });
    }
  }
}
