import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NxWelcome } from './nx-welcome';
import { ButtonComponent } from '@rewards-ds/ui';
import { ThemeService } from './theme.service';

@Component({
  imports: [CommonModule, NxWelcome, RouterModule, ButtonComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  private themeService = inject(ThemeService); // <-- inject here

  themes = this.themeService.getThemes();
  selectedTheme = this.themes[0].url;

  constructor() {
    // Set default theme
    this.themeService.setTheme(this.selectedTheme);
  }

  changeTheme(event: Event) {
    const url = (event.target as HTMLSelectElement).value;
    this.themeService.setTheme(url);
    this.selectedTheme = url; // update current selection
  }
}
