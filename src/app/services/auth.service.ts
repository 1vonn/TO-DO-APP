// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password: string; // NOTE: plain text here only for prototype/demo — do NOT use in production
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private STORAGE_USERS = 'myapp_users';
  private STORAGE_CURRENT = 'myapp_currentUserId';

  constructor(private router: Router) {}

  // read users from localStorage
  private loadUsers(): UserRecord[] {
    const raw = localStorage.getItem(this.STORAGE_USERS);
    return raw ? JSON.parse(raw) : [];
  }

  // save users back to localStorage
  private saveUsers(users: UserRecord[]) {
    localStorage.setItem(this.STORAGE_USERS, JSON.stringify(users));
  }

  // create new user, return created user (or throw error if email exists)
  signup(name: string, email: string, password: string): UserRecord {
    const users = this.loadUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) throw new Error('Email already in use');
    const id = Date.now().toString(); // simple id
    const user: UserRecord = { id, name, email, password };
    users.push(user);
    this.saveUsers(users);
    // auto-login after signup
    this.loginWithUser(user);
    return user;
  }

  // login by email & password
  login(email: string, password: string): UserRecord | null {
    const users = this.loadUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return null;
    this.loginWithUser(user);
    return user;
  }

  // helper: set current user id in storage
  private loginWithUser(user: UserRecord) {
    localStorage.setItem(this.STORAGE_CURRENT, user.id);
  }

  // logout
  logout() {
    localStorage.removeItem(this.STORAGE_CURRENT);
    this.router.navigate(['/']);
  }

  // get currently logged in user (or null)
  currentUser(): UserRecord | null {
    const id = localStorage.getItem(this.STORAGE_CURRENT);
    if (!id) return null;
    const users = this.loadUsers();
    return users.find(u => u.id === id) ?? null;
  }
}
