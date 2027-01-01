import { inject, Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { collection, deleteDoc, doc, onSnapshot, query, setDoc } from 'firebase/firestore';
import { DateTime } from 'luxon';

import { firestore } from '../firebase.client';
import type { Reminder } from '../models/reminder';

import { AccountService } from './account.service';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root',
})
export class ReminderService {
  private readonly notificationService = inject(NotificationService);
  private readonly accountService = inject(AccountService);
  private readonly storageKey = 'reminders';
  private loaded = false;
  private reminders: Reminder[] = [];

  async initialize(): Promise<void> {
    if (!this.loaded) {
      await this.load();
    }
  }

  findById(id: string): Reminder | undefined {
    return this.reminders.find((reminder) => reminder.id === id);
  }

  findByDate(date: DateTime): Reminder[] {
    return this.reminders
      .filter((reminder) => reminder.remindAt.hasSame(date, 'day'))
      .sort((a, b) => a.remindAt.toMillis() - b.remindAt.toMillis()); // Sort by time.
  }

  findInFuture(): Reminder[] {
    const now = DateTime.now();
    return this.reminders
      .filter((reminder) => reminder.remindAt > now)
      .sort((a, b) => a.remindAt.toMillis() - b.remindAt.toMillis()); // Sort by time.
  }

  async add(reminder: Reminder): Promise<void> {
    await this.initialize();
    this.reminders.push(reminder);
    if (this.accountService.user()) {
      await setDoc(doc(collection(firestore, 'users', this.accountService.user()!.uid, 'reminders'), reminder.id), {
        id: reminder.id,
        description: reminder.description,
        remindAt: reminder.remindAt.toISO(),
      });
    }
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
    this.reminders = this.reminders.filter((reminder) => reminder.id !== id);
    if (this.accountService.user()) {
      await deleteDoc(doc(collection(firestore, 'users', this.accountService.user()!.uid, 'reminders'), id));
    }
    await this.persist();
  }

  private async load(): Promise<void> {
    this.loaded = false;
    this.reminders = [];

    if (this.accountService.user()) {
      await new Promise<void>((resolve, _) => {
        const remindersQuery = query(collection(firestore, 'users', this.accountService.user()!.uid, 'reminders'));
        onSnapshot(remindersQuery, async (snapshot) => {
          this.reminders = snapshot.docs.map((item) => {
            const reminder = item.data();
            return {
              id: reminder['id'],
              description: reminder['description'],
              remindAt: DateTime.fromISO(reminder['remindAt']),
            };
          });

          await this.persist();

          resolve();
        });
      });
    } else {
      try {
        const { value } = await Preferences.get({ key: this.storageKey });
        if (value) {
          const reminders = JSON.parse(value);
          if (Array.isArray(reminders)) {
            this.reminders = reminders.map((reminder) => {
              return {
                id: reminder['id'],
                description: reminder['description'],
                remindAt: DateTime.fromISO(reminder['remindAt']),
              };
            });
          }
        }
      } catch (error) {
        console.error(error);
      }
    }

    this.loaded = true;

    await this.notificationService.syncNotifications(this.findInFuture());
  }

  private async persist(): Promise<void> {
    try {
      await Preferences.set({
        key: this.storageKey,
        value: JSON.stringify(this.reminders),
      });
    } catch (error) {
      console.error(error);
    }

    await this.notificationService.syncNotifications(this.findInFuture());
  }
}
