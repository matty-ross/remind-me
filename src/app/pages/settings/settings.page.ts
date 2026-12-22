import { CommonModule } from '@angular/common';
import { Component, inject, signal, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonProgressBar, IonButton } from '@ionic/angular';

import { SettingTimeItemComponent } from '../../components/setting-time-item/setting-time-item.component';
import type { Settings } from '../../models/settings';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonList,
    SettingTimeItemComponent,
    IonProgressBar,
    IonButton,
  ],
})
export class SettingsPage implements OnInit {
  private readonly busyState = signal<boolean>(false);
  readonly settingsService = inject(SettingsService);
  readonly busy = this.busyState.asReadonly();

  settings: Settings = this.settingsService.getSettings();

  async ngOnInit(): Promise<void> {
    this.busyState.set(true);

    await this.settingsService.initialize();

    this.busyState.set(false);
  }
}
