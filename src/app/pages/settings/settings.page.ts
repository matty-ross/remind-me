import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList } from '@ionic/angular';
import { DateTime } from 'luxon';

import { SettingTimeItemComponent } from '../../components/setting-time-item/setting-time-item.component';
import type { Settings } from '../../models/settings';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, SettingTimeItemComponent],
})
export class SettingsPage {
  // TODO: temporary
  settings: Settings = {
    settingsTimes: {
      wakeUpAt: DateTime.now(),
      eatBreakfastAt: DateTime.now(),
      comeInToWorkAt: DateTime.now(),
      eatLunchAt: DateTime.now(),
      leaveWorkAt: DateTime.now(),
      eatDinnerAt: DateTime.now(),
      goToSleepAt: DateTime.now(),
    },
  };
}
