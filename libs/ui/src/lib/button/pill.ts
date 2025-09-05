import { Component, ViewEncapsulation } from '@angular/core';
import { ColorDirective, VariantDirective } from './button';

@Component({
  selector: 'rui-pill, button[ruiPill]',
  template: `<ng-content></ng-content>`,
  styleUrls: ['./pill.scss', './variant.scss', './color.scss'],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'rui-pill' },
  hostDirectives: [
    { directive: ColorDirective, inputs: ['color'] },
    { directive: VariantDirective, inputs: ['variant'] }
  ],
})
export class PillComponent {}
