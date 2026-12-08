import { Component, type OnInit } from '@angular/core';
import { FullCalendarModule, type CalendarOptions } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import interactionPlugin from '@fullcalendar/angular/interaction';
import themePlugin from '@fullcalendar/angular/themes/monarch';

@Component({
  selector: 'app-reminders-calendar',
  templateUrl: './reminders-calendar.component.html',
  styleUrls: ['./reminders-calendar.component.scss'],
  imports: [FullCalendarModule],
})
export class RemindersCalendarComponent implements OnInit {
  calendarOptions?: CalendarOptions;

  ngOnInit(): void {
    this.calendarOptions = {
      colorScheme: 'dark',
      initialView: 'dayGridMonth',
      height: '100%',
      firstDay: 1,
      showNonCurrentDates: false,
      headerToolbar: {
        left: 'prev,next',
        center: 'title',
      },
      plugins: [themePlugin, dayGridPlugin, interactionPlugin],
      dateClick: function (info) {
        console.log('Clicked date:', info.dateStr);
      },
    };
  }
}
