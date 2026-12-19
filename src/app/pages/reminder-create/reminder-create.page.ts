import { CommonModule } from '@angular/common';
import { Component, inject, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { ReminderFormComponent } from '../../components/reminder-form/reminder-form.component';
import type { Reminder } from '../../models/reminder';
import { ReminderService } from '../../services/reminder.service';

@Component({
  selector: 'app-reminder-create',
  templateUrl: './reminder-create.page.html',
  styleUrls: ['./reminder-create.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ReminderFormComponent],
})
export class ReminderCreatePage implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly reminderService = inject(ReminderService);
  date!: Date;

  ngOnInit(): void {
    const dateParam = this.route.snapshot.params['date'];
    this.date = dateParam ? new Date(dateParam) : new Date();
  }

  onSave(reminder: Reminder): void {
    this.reminderService.add(reminder);
    this.router.navigate([
      '/reminders-day',
      `${this.date.getFullYear()}-${this.date.getMonth() + 1}-${this.date.getDate()}`,
    ]);
  }
}
