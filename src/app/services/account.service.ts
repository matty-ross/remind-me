import { Injectable, signal } from '@angular/core';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';

import { firebaseAuth } from '../firebase.client';

// https://firebase.google.com/docs/reference/js/auth

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly userState = signal<User | null>(null);
  private readonly readyState = signal<boolean>(false);
  readonly user = this.userState.asReadonly();
  readonly ready = this.readyState.asReadonly();

  constructor() {
    onAuthStateChanged(firebaseAuth, (user) => {
      this.userState.set(user);
      this.readyState.set(true);
    });
  }

  async register(email: string, password: string): Promise<void> {
    await createUserWithEmailAndPassword(firebaseAuth, email, password);
  }

  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(firebaseAuth, email, password);
  }

  async logout(): Promise<void> {
    await signOut(firebaseAuth);
  }
}
