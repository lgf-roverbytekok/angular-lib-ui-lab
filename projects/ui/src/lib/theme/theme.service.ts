import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  setToken(name: string, value: string) {
    document.documentElement.style.setProperty(name, value);
  }

  getToken(name: string) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  applyTheme(theme: Record<string, string>) {
    Object.entries(theme).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  }
}
