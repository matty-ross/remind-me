import { Component, output, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonList, IonItem, IonTextarea, IonButton, IonDatetime, IonLabel, IonText } from '@ionic/angular';

import type { Reminder } from '../../models/reminder';

@Component({
  selector: 'app-reminder-form',
  templateUrl: './reminder-form.component.html',
  styleUrls: ['./reminder-form.component.scss'],
  imports: [IonList, IonItem, IonTextarea, IonButton, IonDatetime, IonLabel, FormsModule, IonText],
})
export class ReminderFormComponent implements OnInit {
  saved = output<Reminder>();
  description = '';
  remindAt = new Date();

  ngOnInit(): void {
    console.log('test');
  }

  save(): void {
    const description = this.description.trim();
    if (!description) {
      return;
    }

    this.saved.emit({
      id: crypto.randomUUID(),
      description: description,
      remindAt: this.remindAt,
    });
  }
}
