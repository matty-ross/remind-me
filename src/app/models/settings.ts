import type { DateTime } from 'luxon';

export interface SettingsTimes {
  wakeUpAt: DateTime;
  eatBreakfastAt: DateTime;
  comeInToWorkAt: DateTime;
  eatLunchAt: DateTime;
  leaveWorkAt: DateTime;
  eatDinnerAt: DateTime;
  goToSleepAt: DateTime;
}

export interface Settings {
  settingsTimes: SettingsTimes;
}
