import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'rui-icon, [ruiIcon]',
  styleUrl: './icon.scss',
  template: `<i class="icon icon-youtube"></i>`,
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  host: { class: 'rui-icon' },
})
export class IconComponent {}
