import { Component, input } from '@angular/core';
import { IonItem, IonLabel, IonDatetimeButton, IonModal, IonDatetime } from '@ionic/angular';

@Component({
  selector: 'app-setting-time-item',
  templateUrl: './setting-time-item.component.html',
  styleUrls: ['./setting-time-item.component.scss'],
  imports: [IonItem, IonLabel, IonDatetimeButton, IonModal, IonDatetime],
})
export class SettingTimeItemComponent {
  readonly datetimeId = input.required<string>();
  readonly label = input.required<string>();
}
