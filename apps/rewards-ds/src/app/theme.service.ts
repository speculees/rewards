import { Injectable } from '@angular/core';
import { environment } from './themes';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private linkId = 'theme-stylesheet'; // optional, if you want to assign an ID

  getThemes() {
    return environment.themes;
  }

  setTheme(url: string) {
    // Try to find an existing <link rel="stylesheet">
    let linkEl = document.getElementById(this.linkId) as HTMLLinkElement;

    if (!linkEl) {
      // fallback: get the first <link rel="stylesheet"> if ID is not found
      linkEl = document.querySelector('link[rel="stylesheet"]') as HTMLLinkElement;
      
      // Optional: assign it the ID so we can reference it next time
      if (linkEl) linkEl.id = this.linkId;
    }

    if (linkEl) {
      linkEl.href = url; // just update the href
    } else {
      console.error('No <link rel="stylesheet"> found to set theme!');
    }
  }
}
