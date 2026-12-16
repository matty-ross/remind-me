import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

import type { Reminder } from '../models/reminder';

@Injectable({
  providedIn: 'root',
})
export class ReminderService {
  private readonly storageKey = 'reminders';
  private readonly loadedState = signal<boolean>(false);
  private readonly remindersState = signal<Reminder[]>([]);
  readonly loaded = this.loadedState.asReadonly();
  readonly reminders = this.remindersState.asReadonly();

  async initialize(): Promise<void> {
    if (!this.loaded()) {
      await this.load();
    }
  }

  findById(id: string): Reminder | undefined {
    return this.reminders().find((reminder) => reminder.id === id);
  }

  findByDate(date: Date): Reminder[] {
    return this.reminders().filter((reminder) => reminder.remindAt.toDateString() === date.toDateString());
  }

  async add(reminder: Reminder): Promise<void> {
    await this.initialize();
    this.remindersState.update((reminders) => [reminder, ...reminders]);
    await this.persist();
  }

  async update(reminder: Reminder): Promise<void> {
    await this.initialize();
    await this.remove(reminder.id);
    await this.add(reminder);
    await this.persist();
  }

  async remove(id: string): Promise<void> {
    await this.initialize();
    this.remindersState.update((reminders) => reminders.filter((reminder) => reminder.id !== id));
    await this.persist();
  }

  private async load(): Promise<void> {
    this.loadedState.set(false);
    this.remindersState.set([]);

    try {
      const { value } = await Preferences.get({ key: this.storageKey });
      if (value) {
        const reminders = JSON.parse(value);
        if (Array.isArray(reminders)) {
          this.remindersState.set(
            reminders.map((reminder) => {
              return {
                id: reminder['id'],
                description: reminder['description'],
                remindAt: new Date(reminder['remindAt']),
              };
            }),
          );
        }
      }
    } catch (error) {
      console.error(error);
    }

    this.loadedState.set(true);
  }

  private async persist(): Promise<void> {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(this.remindersState()),
    });
  }
}
