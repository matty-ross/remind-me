import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

const envContent = readFileSync('/.env', { encoding: 'utf-8' });
const env = parseEnv(envContent);

export const firebaseConfig = {
  apiKey: env['FIREBASE_API_KEY'],
  authDomain: env['FIREBASE_AUTH_DOMAIN'],
  projectId: env['FIREBASE_PROJECT_ID'],
  storageBucket: env['FIREBASE_STORAGE_BUCKET'],
  messagingSenderId: env['FIREBASE_MESSAGING_SENDER_ID'],
  appId: env['FIREBASE_APP_ID'],
};
