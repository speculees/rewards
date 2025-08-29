import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private linkId = 'theme-stylesheet'; // optional, if you want to assign an ID

  private themeMap = environment.STYLES.map(url => ({
    name: url.split('/').pop(),
    url
  }));

  get themes() {
    return this.themeMap;
  }



  setTheme(url: string) {
    // Try to find an existing <link rel="stylesheet">
    let linkEl = document.getElementById(this.linkId) as HTMLLinkElement;

    if (!linkEl) {
      // fallback: get the first <link rel="stylesheet"> if ID is not found
      linkEl = document.querySelector('.theme-css') as HTMLLinkElement;

      // Optional: assign it the ID so we can reference it next time
      if (linkEl) linkEl.id = this.linkId;
    }

    if (linkEl) {
      linkEl.href = url; // just update the href
    } else {
      console.error('No <link rel="stylesheet"> found to set theme!');
    }
  }

  selectedTheme = this.themes[0];
}
