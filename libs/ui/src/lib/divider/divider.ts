import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

export type Orientation = 'horizontal' | 'vertical';

@Component({
  selector: 'rui-divider',
  standalone: true,
  imports: [CommonModule],
  template: '', 
  styleUrls: ['./divider.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'rui-divider',
    '[class.rui-divider--vertical]': 'orientation === "vertical"',
    'role': 'separator',
    '[attr.aria-orientation]': 'orientation'
  },
})
export class DividerComponent {

  @Input() orientation: Orientation = 'horizontal';
}
