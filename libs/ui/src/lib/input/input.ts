import { ChangeDetectionStrategy, Component, ElementRef, inject, Input, ViewEncapsulation } from '@angular/core';

export type InputVariant = 'primary' | 'secondary';

@Component({
  selector: 'rui-input',
  template: `
    <ng-content select="input, textarea"></ng-content>
    <ng-content select="[ruiIcon]"></ng-content>
  `,
  styleUrls: ['./input.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  host: {
    '[class.rui-input]': 'true',
    '[class.rui-input--focused]': 'focused',
    '[class.rui-input--disabled]': 'disabled',
    '[class.rui-input--primary]': 'variant === "primary"',
    '[class.rui-input--secondary]': 'variant === "secondary"',
  }
})
export class InputComponent {
  private el = inject(ElementRef);

  @Input() variant: InputVariant = 'primary';
  @Input() focused = false;
  @Input() disabled = false;
}