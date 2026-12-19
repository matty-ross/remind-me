import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonSpinner, IonButton } from '@ionic/angular';
import { DateTime } from 'luxon';

import { ReminderFormComponent } from '../../components/reminder-form/reminder-form.component';
import type { Reminder } from '../../models/reminder';
import { ReminderService } from '../../services/reminder.service';

@Component({
  selector: 'app-reminder-detail',
  templateUrl: './reminder-detail.page.html',
  styleUrls: ['./reminder-detail.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReminderFormComponent,
    IonSpinner,
    IonButton,
  ],
})
export class ReminderDetailPage implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  readonly reminderService = inject(ReminderService);
  readonly loadedState = signal<boolean>(false);
  
  reminder?: Reminder;
  date!: DateTime;

  async ngOnInit(): Promise<void> {
    await this.reminderService.initialize();

    const id = this.activatedRoute.snapshot.params['id'];
    this.reminder = this.reminderService.findById(id);
    this.date = this.reminder ? this.reminder.remindAt : DateTime.now();

    this.loadedState.set(true);
  }

  onSave(reminder: Reminder): void {
    this.reminderService.update(reminder);
    this.router.navigate([
      '/reminders-day',
      this.date.toFormat('yyyy-MM-dd'),
    ]);
  }

  onDelete(id: string): void {
    this.reminderService.remove(id);
    this.router.navigate([
      '/reminders-day',
      this.date.toFormat('yyyy-MM-dd'),
    ]);
  }
}
