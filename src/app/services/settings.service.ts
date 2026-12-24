import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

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

  async getSettings(): Promise<Settings> {
    await this.initialize();
    return structuredClone(this.settings);
  }

  async update(settings: Settings): Promise<void> {
    await this.initialize();
    this.settings = structuredClone(settings);
    await this.persist();
  }

  private async load(): Promise<void> {
    this.loaded = false;

    try {
      const { value } = await Preferences.get({ key: this.storageKey });
      if (value) {
        this.settings = JSON.parse(value);
      }
    } catch (error) {
      console.error(error);
    }

    this.loaded = true;
  }

  private async persist(): Promise<void> {
    try {
      await Preferences.set({
        key: this.storageKey,
        value: JSON.stringify(this.settings),
      });
    } catch (error) {
      console.error(error);
    }
  }

  private createSettingsWithDefaults(): Settings {
    return {
      settingsTimes: {
        wakeUpAt: '06:00',
        eatBreakfastAt: '06:30',
        comeInToWorkAt: '07:00',
        eatLunchAt: '12:00',
        leaveWorkAt: '15:00',
        eatDinnerAt: '18:00',
        goToSleepAt: '22:00',
      },
    };
  }
}
