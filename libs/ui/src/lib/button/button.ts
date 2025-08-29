import { Component, Directive, Input, ViewEncapsulation } from '@angular/core';

export type Variant = 'outlined' | 'contained' | 'text';
export type Color = 'primary' | 'black' | 'white';

@Directive({
  selector: '[ruiVariant]',
  host: {
    '[class.rui-variant--outlined]': 'variant === "outlined"',
    '[class.rui-variant--contained]': 'variant === "contained"',
    '[class.rui-variant--text]': 'variant === "text"',
  },
})
export class VariantDirective {
  @Input() variant: Variant = 'contained';
}

@Directive({
  selector: '[ruiColor]',
  host: {
    '[class.rui-color--primary]': 'color === "primary"',
    '[class.rui-color--black]': 'color === "black"',
    '[class.rui-color--white]': 'color === "white"',
  },
})
export class ColorDirective {
  @Input() color: Color = 'primary';
}

@Component({
  selector: '[ruiButton]',
  template: '<ng-content></ng-content>',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  styleUrls: ['./button.scss', './color.scss', './variant.scss'],
  hostDirectives: [
    { directive: VariantDirective, inputs: ['variant'] },
    { directive: ColorDirective, inputs: ['color'] }
  ],
  host: {
    'class': 'rui-button',
  }
})
export class ButtonComponent {
}

@Component({
  selector: '[ruiButtonIcon]',
  template: '<ng-content></ng-content>',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  styleUrls: ['./button-icon.scss', './color.scss', './variant.scss'],
  hostDirectives: [
    { directive: VariantDirective, inputs: ['variant'] },
    { directive: ColorDirective, inputs: ['color'] }
  ],
  host: {'class': 'rui-button-icon'}
})
export class IconButtonComponent {
  @Input() color: Color = 'primary';
  @Input() variant: Variant = 'contained';
}
