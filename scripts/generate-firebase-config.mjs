import { readFileSync, writeFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

const projectRoot = new URL('../', import.meta.url);

const envContent = readFileSync(new URL('.env', projectRoot), { encoding: 'utf-8' });
const env = parseEnv(envContent);

const firebaseConfig = {
  apiKey: env['FIREBASE_API_KEY'],
  authDomain: env['FIREBASE_AUTH_DOMAIN'],
  projectId: env['FIREBASE_PROJECT_ID'],
  storageBucket: env['FIREBASE_STORAGE_BUCKET'],
  messagingSenderId: env['FIREBASE_MESSAGING_SENDER_ID'],
  appId: env['FIREBASE_APP_ID'],
};

const firebaseConfigContent = `export const firebaseConfig = ${JSON.stringify(firebaseConfig, null, 2)};\n`;
writeFileSync(new URL('src/app/firebase.config.ts', projectRoot), firebaseConfigContent, { encoding: 'utf-8' });

console.log('Done.');
