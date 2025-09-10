import { booleanAttribute, Component, ElementRef, inject, Input, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ColorDirective, VariantDirective } from './button';
import { fromEvent, merge, Subscription } from 'rxjs';

@Component({
  selector: 'rui-pill, button[ruiPill]',
  template: `<ng-content></ng-content>`,
  styleUrls: ['./pill.scss', './variant.scss', './color.scss'],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    { directive: ColorDirective, inputs: ['color'] },
    VariantDirective
  ],
  host: {
    class: 'rui-pill rui-pill--rounded',
    role: 'button'
  },
})
export class PillComponent implements OnInit, OnDestroy {
  private _selected = false;
  private variantDirective = inject(VariantDirective);
  private el = inject(ElementRef);
  private subscription = new Subscription();

  @Input({ transform: booleanAttribute })
  get selected(): boolean {
    return this._selected;
  }

  set selected(value: boolean) {
    this._selected = value;
    this.variantDirective.variant = value ? 'contained' : 'outlined';
  }

  ngOnInit(): void {
    this.subscription.add(
      merge(
        fromEvent(this.el.nativeElement, 'mouseenter'),
        fromEvent(this.el.nativeElement, 'mouseleave')
      ).subscribe((e: unknown) => {
        if (e instanceof MouseEvent) {
          this.variantDirective.variant = e.type === 'mouseenter' ? 'contained' : (
            this.selected ? 'contained' : 'outlined'
          );
        }
      })
    )
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
