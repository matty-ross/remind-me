import { Component, input, output, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonList, IonItem, IonTextarea, IonButton, IonDatetime, IonLabel } from '@ionic/angular';

import type { Reminder } from '../../models/reminder';

@Component({
  selector: 'app-reminder-form',
  templateUrl: './reminder-form.component.html',
  styleUrls: ['./reminder-form.component.scss'],
  imports: [IonList, IonItem, IonTextarea, IonButton, IonDatetime, IonLabel, FormsModule],
})
export class ReminderFormComponent implements OnInit {
  readonly saved = output<Reminder>();
  readonly reminder = input<Reminder>();
  readonly date = input.required<Date>();
  description = '';
  remindAt = '';

  ngOnInit(): void {
    this.description = this.reminder()?.description ?? '';
    this.remindAt = this.reminder()?.remindAt.toISOString() ?? '';
  }

  save(): void {
    const description = this.description.trim();

    const remindAt = new Date(this.remindAt);
    remindAt.setFullYear(this.date().getFullYear());
    remindAt.setMonth(this.date().getMonth());
    remindAt.setDate(this.date().getDate());

    this.saved.emit({
      id: this.reminder()?.id ?? crypto.randomUUID(),
      description: description,
      remindAt: remindAt,
    });
  }
}
