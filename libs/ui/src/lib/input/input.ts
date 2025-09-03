import { AfterContentInit, ChangeDetectionStrategy, Component, ElementRef, inject, Input, OnDestroy, ViewEncapsulation } from '@angular/core';
import { fromEvent, merge, Subscription, tap } from 'rxjs';

export type InputVariant = 'primary' | 'secondary';

@Component({
  selector: 'rui-input',
  template: '<ng-content></ng-content>',
  styleUrl: './input.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  host: {
    'class': 'rui-input',
    '[class.rui-input--focused]': '_focused',
    '[class.rui-input--disabled]': '_input?.disabled',
    '[class.rui-input--primary]': 'variant === "primary"',
    '[class.rui-input--secondary]': 'variant === "secondary"',
  }
})
export class InputComponent implements AfterContentInit, OnDestroy {
  private el = inject(ElementRef);
  private subscription = new Subscription();

  @Input() variant: InputVariant = 'primary';

  _focused = false;
  _input?: HTMLInputElement | HTMLTextAreaElement;

  ngAfterContentInit(): void {
    this._input = this.el?.nativeElement.querySelector('input, textarea');

    if (!this._input) return;

    const subscription = merge(
      fromEvent(this._input, 'focus').pipe(tap(() => this._focused = true)),
      fromEvent(this._input, 'blur').pipe(tap(() => this._focused = false)),
    ).subscribe();

    this.subscription.add(subscription);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
