import { Component, Input, AfterViewInit, ElementRef } from '@angular/core';
// Import Syncfusion button class to render inside wrapper
import { Button } from '@syncfusion/ej2-buttons';

@Component({
  selector: 'lgf-sf-button',
  template: `<button #btnRef class="lgf-sf-btn"><ng-content></ng-content></button>`,
  styles: [`
    .lgf-sf-btn {
      padding: var(--spacing-sm, 8px) var(--spacing-md, 16px);
      border-radius: var(--radius-md, 8px);
      font-family: var(--font-family-base, system-ui);
    }
  `]
})
export class SfButtonComponent implements AfterViewInit {
  @Input() variant: 'primary' | 'secondary' | 'ghost' = 'primary';
  @Input() disabled = false;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const native = (this.el.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement;
    const options: any = {
      isPrimary: this.variant === 'primary'
    };
    const btn = new Button(options, native);
    if (this.disabled) {
      btn.disabled = true;
    }
  }
}
