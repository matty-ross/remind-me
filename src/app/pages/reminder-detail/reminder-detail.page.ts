import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonBackButton,
  IonProgressBar,
} from '@ionic/angular';
import type { DateTime } from 'luxon';

import { ReminderAudioInputComponent } from '../../components/reminder-audio-input/reminder-audio-input.component';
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
    IonButton,
    IonButtons,
    IonBackButton,
    IonProgressBar,
    ReminderAudioInputComponent,
  ],
})
export class ReminderDetailPage implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly busyState = signal<boolean>(false);
  private readonly initializedState = signal<boolean>(false);
  readonly reminderService = inject(ReminderService);
  readonly busy = this.busyState.asReadonly();
  readonly initialized = this.initializedState.asReadonly();

  reminder!: Reminder;
  date!: DateTime;

  async ngOnInit(): Promise<void> {
    this.busyState.set(true);

    await this.reminderService.initialize();

    const id = this.activatedRoute.snapshot.params['id'];
    const reminder = this.reminderService.findById(id);
    if (!reminder) {
      this.busyState.set(false);
      this.router.navigate(['/reminders']);
      return;
    }

    this.reminder = reminder;
    this.date = this.reminder.remindAt;

    this.busyState.set(false);
    this.initializedState.set(true);
  }

  async onSave(reminder: Reminder): Promise<void> {
    this.busyState.set(true);

    await this.reminderService.update(reminder);

    this.busyState.set(false);
    this.router.navigate(['/reminders-day', this.date.toFormat('yyyy-MM-dd')]);
  }

  async onDelete(id: string): Promise<void> {
    this.busyState.set(true);

    await this.reminderService.remove(id);

    this.busyState.set(false);
    this.router.navigate(['/reminders-day', this.date.toFormat('yyyy-MM-dd')]);
  }
}
