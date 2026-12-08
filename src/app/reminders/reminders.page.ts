import { Component } from '@angular/core';
import { FullCalendarModule, type CalendarOptions } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import interactionPlugin from '@fullcalendar/angular/interaction';
import themePlugin from '@fullcalendar/angular/themes/monarch';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-reminders',
  templateUrl: 'reminders.page.html',
  styleUrls: ['reminders.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, FullCalendarModule],
})
export class RemindersPage {
  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    firstDay: 1,
    showNonCurrentDates: false,
    height: '100%',
    plugins: [themePlugin, dayGridPlugin, interactionPlugin],
    dateClick: function (info) {
      console.log('Clicked date:', info.dateStr);
    },
  };
}
