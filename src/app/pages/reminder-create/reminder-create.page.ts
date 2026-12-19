import { CommonModule } from '@angular/common';
import { Component, inject, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { DateTime } from 'luxon';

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
  private readonly activatedRoute = inject(ActivatedRoute);
  readonly reminderService = inject(ReminderService);
  
  date!: DateTime;

  ngOnInit(): void {
    const date = this.activatedRoute.snapshot.params['date'];
    this.date = DateTime.fromFormat(date, 'yyyy-MM-dd');
  }

  onSave(reminder: Reminder): void {
    this.reminderService.add(reminder);
    this.router.navigate([
      '/reminders-day',
      this.date.toFormat('yyyy-MM-dd'),
    ]);
  }
}
