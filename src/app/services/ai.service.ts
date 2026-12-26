import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

import type { AudioRecording } from '../models/audio-recording';
import type { Reminder } from '../models/reminder';
import type { Settings } from '../models/settings';

// https://googleapis.github.io/js-genai/release_docs/index.html

@Injectable({
  providedIn: 'root',
})
export class AiService {
  private readonly ai = new GoogleGenAI();

  async createReminder(audioRecording: AudioRecording, settings: Settings): Promise<Reminder> {
    const interaction = await this.ai.interactions.create({
      model: 'models/gemini-helium',
      system_instruction: this.createSystemInstruction(settings),
      input: {
        type: 'audio',
        data: audioRecording.data,
        mime_type: audioRecording.mimeType,
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: this.createResponseSchema(),
      },
      generation_config: {
        thinking_level: 'low',
      },
    });

    return JSON.parse(interaction.output_text!);
  }

  private createSystemInstruction(settings: Settings): string {
    const systemInstructions = [
      'Create a short reminder suitable for a mobile notification.',
      'Use the following times (a JSON object) for additional context.',
      'The times must be obeyed, unless the user asks for a specific time, or the time cannot be determined.',
      JSON.stringify(settings.settingsTimes),
    ];

    return systemInstructions.join(' ');
  }

  private createResponseSchema(): object {
    return {
      type: 'object',
      properties: {
        description: { type: 'string' },
        remindAt: { type: 'string' },
      },
      required: ['description', 'remindAt'],
    };
  }
}
