import type { DateTime } from 'luxon';

export interface Reminder {
  id: string;
  description: string;
  remindAt: DateTime;
}
