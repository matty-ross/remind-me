import { Component, input, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonItem, IonLabel, IonDatetimeButton, IonModal, IonDatetime } from '@ionic/angular';
import type { DateTime } from 'luxon';

@Component({
  selector: 'app-setting-time-item',
  templateUrl: './setting-time-item.component.html',
  styleUrls: ['./setting-time-item.component.scss'],
  imports: [IonItem, IonLabel, IonDatetimeButton, IonModal, IonDatetime, FormsModule],
})
export class SettingTimeItemComponent implements OnInit {
  readonly datetimeId = input.required<string>();
  readonly label = input.required<string>();
  readonly settingTime = input.required<DateTime>();

  settingTimeValue = '';

  ngOnInit(): void {
    this.settingTimeValue = this.settingTime().toISO() ?? '';
  }
}
