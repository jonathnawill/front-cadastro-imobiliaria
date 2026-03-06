import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({ selector: 'input[appCpfMask]', standalone: true })
export class CpfMaskDirective {
  private el = inject(ElementRef<HTMLInputElement>);
  private control = inject(NgControl, { optional: true });

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement | null)?.value ?? '';
    const digits = value.replace(/\D/g, '').slice(0, 11);
    const formatted = digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    this.setValue(formatted);
  }

  private setValue(value: string): void {
    const input = this.el.nativeElement;
    if (input.value !== value) {
      input.value = value;
      this.control?.control?.setValue(value, { emitEvent: false });
    }
  }
}
