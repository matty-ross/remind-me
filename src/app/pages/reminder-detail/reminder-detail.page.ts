import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonSpinner, IonButton } from '@ionic/angular';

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
  private readonly route = inject(ActivatedRoute);
  private readonly reminderService = inject(ReminderService);
  private readonly loadedState = signal<boolean>(false);
  reminder?: Reminder;
  date?: Date;

  async ngOnInit(): Promise<void> {
    await this.reminderService.initialize();

    const id = this.route.snapshot.params['id'];
    this.reminder = this.reminderService.findById(id);
    this.date = this.reminder ? new Date(this.reminder.remindAt) : new Date();

    this.loadedState.set(true);
  }

  onSave(reminder: Reminder): void {
    this.reminderService.update(reminder);
    this.router.navigate([
      '/reminders-day',
      `${this.date!.getFullYear()}-${this.date!.getMonth() + 1}-${this.date!.getDate()}`,
    ]);
  }

  onDelete(id: string): void {
    this.reminderService.remove(id);
    this.router.navigate([
      '/reminders-day',
      `${this.date!.getFullYear()}-${this.date!.getMonth() + 1}-${this.date!.getDate()}`,
    ]);
  }
}
