import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonProgressBar,
  IonButton,
  IonText,
} from '@ionic/angular';
import { DateTime } from 'luxon';

import { SettingTimeItemComponent } from '../../components/setting-time-item/setting-time-item.component';
import type { Settings } from '../../models/settings';
import { AccountService } from '../../services/account.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    SettingTimeItemComponent,
    IonProgressBar,
    IonButton,
    IonText,
  ],
})
export class SettingsPage implements OnInit {
  private readonly busyState = signal<boolean>(false);
  private readonly initializedState = signal<boolean>(false);
  readonly settingsService = inject(SettingsService);
  readonly accountService = inject(AccountService);
  readonly busy = this.busyState.asReadonly();
  readonly initialized = this.initializedState.asReadonly();

  settings!: Settings;

  async ngOnInit(): Promise<void> {
    this.busyState.set(true);

    this.settings = await this.settingsService.getSettings();

    this.busyState.set(false);
    this.initializedState.set(true);
  }

  setTime(property: keyof Settings['settingsTimes'], time: string): void {
    this.settings.settingsTimes[property] = DateTime.fromISO(time).toFormat('HH:mm');
  }

  async onSave(): Promise<void> {
    this.busyState.set(true);

    await this.settingsService.update(this.settings);

    this.busyState.set(false);
  }
}
