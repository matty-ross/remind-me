import { Component, input, output, model, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonList, IonItem, IonTextarea, IonDatetime, IonLabel } from '@ionic/angular';
import { DateTime } from 'luxon';

import type { Reminder } from '../../models/reminder';
import type { ReminderAiResponse } from '../../models/reminder-ai-response';

@Component({
  selector: 'app-reminder-form',
  templateUrl: './reminder-form.component.html',
  styleUrls: ['./reminder-form.component.scss'],
  imports: [IonList, IonItem, IonTextarea, IonDatetime, IonLabel, FormsModule],
})
export class ReminderFormComponent implements OnInit {
  readonly reminder = input<Reminder>();
  readonly date = input.required<DateTime>();
  readonly busy = input.required<boolean>();
  readonly saved = output<Reminder>();
  readonly description = model<string>('');
  readonly remindAt = model<string>('');

  ngOnInit(): void {
    this.description.set(this.reminder()?.description ?? '');
    this.remindAt.set((this.reminder()?.remindAt ?? DateTime.now()).toFormat('HH:mm'));
  }

  fillReminderAiResponse(reminderAiResponse: ReminderAiResponse): void {
    this.description.set(reminderAiResponse.description);
    this.remindAt.set(reminderAiResponse.remindAt ?? DateTime.now().toFormat('HH:mm'));
  }

  save(): void {
    const description = this.description().trim();

    const remindAt = DateTime.fromISO(this.remindAt()).set({
      year: this.date().year,
      month: this.date().month,
      day: this.date().day,
    });

    if (!description || !remindAt.isValid) {
      return;
    }

    this.saved.emit({
      id: this.reminder()?.id ?? crypto.randomUUID(),
      description: description,
      remindAt: remindAt,
    });
  }
}
