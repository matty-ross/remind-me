import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonItem, IonLabel, IonDatetimeButton, IonModal, IonDatetime } from '@ionic/angular';

@Component({
  selector: 'app-setting-time-item',
  templateUrl: './setting-time-item.component.html',
  styleUrls: ['./setting-time-item.component.scss'],
  imports: [IonItem, IonLabel, IonDatetimeButton, IonModal, IonDatetime, FormsModule],
})
export class SettingTimeItemComponent {
  readonly datetimeId = input.required<string>();
  readonly label = input.required<string>();
  readonly busy = input.required<boolean>();
  readonly time = model.required<string>();
}
