import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@rewards-ds/ui';
import { Header } from './header/header';

@Component({
  imports: [Header, CommonModule, RouterModule, ButtonComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
}
