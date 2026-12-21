import { Component, input, output, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonList, IonItem, IonTextarea, IonDatetime, IonLabel } from '@ionic/angular';
import { DateTime } from 'luxon';

import type { Reminder } from '../../models/reminder';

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

  description = '';
  remindAt = '';

  ngOnInit(): void {
    this.description = this.reminder()?.description ?? '';
    this.remindAt = this.reminder()?.remindAt.toISO() ?? '';
  }

  save(): void {
    const description = this.description.trim();

    const remindAt = DateTime.fromISO(this.remindAt).set({
      year: this.date().year,
      month: this.date().month,
      day: this.date().day,
    });

    this.saved.emit({
      id: this.reminder()?.id ?? crypto.randomUUID(),
      description: description,
      remindAt: remindAt,
    });
  }
}
