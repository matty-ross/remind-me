import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { DateTime } from 'luxon';

import type { Settings } from '../models/settings';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private readonly storageKey = 'settings';
  private loaded = false;
  private settings: Settings = this.createSettingsWithDefaults();

  async initialize(): Promise<void> {
    if (!this.loaded) {
      await this.load();
    }
  }

  getSettings(): Settings {
    return this.settings;
  }

  async update(): Promise<void> {
    await this.initialize();
    await this.persist();
  }

  private async load(): Promise<void> {
    this.loaded = false;

    try {
      const { value } = await Preferences.get({ key: this.storageKey });
      if (value) {
        const settings = JSON.parse(value);
        this.settings = {
          settingsTimes: {
            wakeUpAt: DateTime.fromISO(settings['settingsTimes']['wakeUpAt']),
            eatBreakfastAt: DateTime.fromISO(settings['settingsTimes']['eatBreakfastAt']),
            comeInToWorkAt: DateTime.fromISO(settings['settingsTimes']['comeInToWorkAt']),
            eatLunchAt: DateTime.fromISO(settings['settingsTimes']['eatLunchAt']),
            leaveWorkAt: DateTime.fromISO(settings['settingsTimes']['leaveWorkAt']),
            eatDinnerAt: DateTime.fromISO(settings['settingsTimes']['eatDinnerAt']),
            goToSleepAt: DateTime.fromISO(settings['settingsTimes']['goToSleepAt']),
          },
        };
      }
    } catch (error) {
      console.error(error);
    }

    this.loaded = true;
  }

  private async persist(): Promise<void> {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(this.settings),
    });
  }

  private createSettingsWithDefaults(): Settings {
    return {
      settingsTimes: {
        wakeUpAt: DateTime.fromFormat('06:00', 'HH:mm'),
        eatBreakfastAt: DateTime.fromFormat('06:30', 'HH:mm'),
        comeInToWorkAt: DateTime.fromFormat('07:00', 'HH:mm'),
        eatLunchAt: DateTime.fromFormat('12:00', 'HH:mm'),
        leaveWorkAt: DateTime.fromFormat('15:00', 'HH:mm'),
        eatDinnerAt: DateTime.fromFormat('18:00', 'HH:mm'),
        goToSleepAt: DateTime.fromFormat('22:00', 'HH:mm'),
      },
    };
  }
}
