import { Component, HostBinding, Input, ViewEncapsulation } from '@angular/core';
import { ColorDirective } from '../button/button';

export type TypographyBaseWeight = 'regular' | 'bold';
export type TypographyVariant = 'subtitle'
  | 'heading'
  | 'subheading'
  | 'title-hero'
  | 'title-page'
  | 'body-base'
  | 'body-strong'
  | 'body-emphasis'
  | 'body-link'
  | 'body-small'
  | 'body-small-strong';

@Component({
  selector: '[ruiTypography]',
  template: '<ng-content></ng-content>',
  styleUrl: './typography.scss',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    { directive: ColorDirective, inputs: ['color'] }
  ]
})
export class TypographyComponent {
  @HostBinding('class')
  get className() {
    let className = 'rui-typography';

    if (this.variant) {
      className += ` rui-typography--${this.variant}`;
    }

    if (this.weight === 'bold') {
      className += ` rui-typography--${this.weight}`;
    }

    return className;
  }

  @Input() variant?: TypographyVariant;
  @Input() weight?: TypographyBaseWeight;
}
