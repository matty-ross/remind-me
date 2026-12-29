import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { type ActionPerformed, LocalNotifications } from '@capacitor/local-notifications';

import type { Reminder } from '../models/reminder';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly router = inject(Router);

  async syncNotifications(reminders: Reminder[]): Promise<void> {
    await LocalNotifications.cancelAll();

    let id = 1;
    await LocalNotifications.schedule({
      notifications: reminders.map((reminder) => {
        return {
          id: id++,
          title: 'Remind ME',
          body: reminder.description,
          schedule: {
            at: reminder.remindAt.toJSDate(),
            allowWhileIdle: true,
          },
          extra: reminder.id,
        };
      }),
    });

    LocalNotifications.addListener('localNotificationActionPerformed', (notificationAction) =>
      this.onNotificationAction(notificationAction),
    );
  }

  private onNotificationAction(notificationAction: ActionPerformed): void {
    const reminderId = notificationAction.notification.extra;
    this.router.navigate(['/reminder-detail', reminderId]);
  }
}
