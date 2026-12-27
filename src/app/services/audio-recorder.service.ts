import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { CapacitorAudioRecorder } from '@capgo/capacitor-audio-recorder';

import type { AudioRecording } from '../models/audio-recording';

// https://capgo.app/docs/plugins/audio-recorder/getting-started/

@Injectable({
  providedIn: 'root',
})
export class AudioRecorderService {
  async startRecording(): Promise<void> {
    const mic = await CapacitorAudioRecorder.requestPermissions();
    if (mic.recordAudio !== 'granted') {
      throw new Error('Microphone permission required');
    }

    await CapacitorAudioRecorder.startRecording({
      sampleRate: 44100,
      bitRate: 128000,
    });
  }

  async stopRecording(): Promise<AudioRecording> {
    const { uri, blob } = await CapacitorAudioRecorder.stopRecording();
    const audioRecording = await this.processAudioRecording(uri, blob);

    return audioRecording;
  }

  private async processAudioRecording(uri?: string, blob?: Blob): Promise<AudioRecording> {
    if (Capacitor.getPlatform() !== 'web') {
      const response = await fetch(Capacitor.convertFileSrc(uri!));
      blob = await response.blob();
    }

    const dataUrl = await new Promise((resolve, _) => {
      const fileReader = new FileReader();
      fileReader.onloadend = () => resolve(fileReader.result);

      fileReader.readAsDataURL(blob!);
    });

    return {
      dataUrl: dataUrl as string,
      mimeType: blob!.type,
    };
  }
}
