import { Component, HostBinding, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'rui-icon, [ruiIcon]',
  styleUrl: './icon.scss',
  template: '<ng-content></ng-content>',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  host: { class: 'rui-icons' },
})
export class IconComponent {

  @Input()
  @HostBinding('style.font-size')
  size = '1em';
}
