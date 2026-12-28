import { Component, inject, output, signal } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { close, mic } from 'ionicons/icons';

import type { ReminderAiResponse } from '../../models/reminder-ai-response';
import { AiService } from '../../services/ai.service';
import { AudioRecorderService } from '../../services/audio-recorder.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-reminder-audio-input',
  templateUrl: './reminder-audio-input.component.html',
  styleUrls: ['./reminder-audio-input.component.scss'],
  imports: [IonButton, IonIcon],
})
export class ReminderAudioInputComponent {
  private readonly recordingState = signal<boolean>(false);
  private readonly audioRecorderService = inject(AudioRecorderService);
  private readonly aiService = inject(AiService);
  private readonly settingsService = inject(SettingsService);
  readonly recording = this.recordingState.asReadonly();
  readonly parsed = output<ReminderAiResponse>();

  constructor() {
    addIcons({ mic, close });
  }

  async startRecording(): Promise<void> {
    this.recordingState.set(true);

    await this.audioRecorderService.startRecording();
  }

  async stopRecording(): Promise<void> {
    const audioRecording = await this.audioRecorderService.stopRecording();
    const settings = await this.settingsService.getSettings();
    const reminderAiResponse = await this.aiService.createReminder(audioRecording, settings);

    this.recordingState.set(false);

    this.parsed.emit(reminderAiResponse);
  }
}
