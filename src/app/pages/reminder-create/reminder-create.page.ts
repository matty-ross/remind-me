import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonProgressBar,
  IonButton,
} from '@ionic/angular';
import { DateTime } from 'luxon';

import { ReminderAudioInputComponent } from '../../components/reminder-audio-input/reminder-audio-input.component';
import { ReminderFormComponent } from '../../components/reminder-form/reminder-form.component';
import type { Reminder } from '../../models/reminder';
import { ReminderService } from '../../services/reminder.service';

@Component({
  selector: 'app-reminder-create',
  templateUrl: './reminder-create.page.html',
  styleUrls: ['./reminder-create.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReminderFormComponent,
    IonButtons,
    IonBackButton,
    IonProgressBar,
    IonButton,
    ReminderAudioInputComponent,
  ],
})
export class ReminderCreatePage implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly busyState = signal<boolean>(false);
  readonly reminderService = inject(ReminderService);
  readonly busy = this.busyState.asReadonly();

  date!: DateTime;

  ngOnInit(): void {
    const date = this.activatedRoute.snapshot.params['date'];
    this.date = DateTime.fromFormat(date, 'yyyy-MM-dd');
  }

  async onSave(reminder: Reminder): Promise<void> {
    this.busyState.set(true);

    await this.reminderService.add(reminder);

    this.busyState.set(false);
    this.router.navigate(['/reminders-day', this.date.toFormat('yyyy-MM-dd')]);
  }
}
