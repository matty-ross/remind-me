import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

import type { AudioRecording } from '../models/audio-recording';
import type { ReminderAiResponse } from '../models/reminder-ai-response';
import type { Settings } from '../models/settings';

// https://googleapis.github.io/js-genai/release_docs/index.html

@Injectable({
  providedIn: 'root',
})
export class AiService {
  async createReminder(audioRecording: AudioRecording, settings: Settings): Promise<ReminderAiResponse> {
    const ai = new GoogleGenAI();

    const interaction = await ai.interactions.create({
      model: 'models/gemini-helium',
      system_instruction: this.createSystemInstruction(),
      input: [
        {
          type: 'audio',
          data: audioRecording.dataUrl.split('base64,')[1],
          mime_type: audioRecording.mimeType,
        },
        {
          type: 'text',
          text: JSON.stringify(settings.settingsTimes),
        },
      ],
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

  private createSystemInstruction(): string {
    const systemInstructions = [
      'Extract a reminder from the user audio recording and return JSON matching the schema.',
      'Write "description" as a short, natural mobile notification in the same language spoken in the audio.',
      'Set "remindAt" as a 24-hour time in HH:mm format (00:00 to 23:59) in this priority order: (1) an explicit time in the audio, (2) a matching time from the provided times JSON, or (3) null if no time can be determined.',
    ];

    return systemInstructions.join(' ');
  }

  private createResponseSchema(): object {
    return {
      type: 'object',
      properties: {
        description: {
          type: 'string',
          description: 'Short mobile notification text in the spoken language',
        },
        remindAt: {
          type: ['string', 'null'],
          description:
            '24-hour time in HH:mm format (e.g., "09:30", "18:00") or null if no time is stated or inferable',
        },
      },
      required: ['description', 'remindAt'],
    };
  }
}
