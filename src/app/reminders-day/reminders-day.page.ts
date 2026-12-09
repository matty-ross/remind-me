import { CommonModule } from '@angular/common';
import { Component, inject, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-reminders-day',
  templateUrl: './reminders-day.page.html',
  styleUrls: ['./reminders-day.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class RemindersDayPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  date?: string;

  ngOnInit(): void {
    const dateParam = this.route.snapshot.paramMap.get('date');
    const date = dateParam ? new Date(dateParam) : new Date();
    
    this.date = date.toLocaleDateString('sk');
  }
}
