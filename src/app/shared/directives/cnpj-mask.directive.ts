import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

/** Aplica máscara 00.000.000/0000-00 ao digitar. */
@Directive({ selector: 'input[appCnpjMask]', standalone: true })
export class CnpjMaskDirective {
  private el = inject(ElementRef<HTMLInputElement>);
  private control = inject(NgControl, { optional: true });

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement | null)?.value ?? '';
    const digits = value.replace(/\D/g, '').slice(0, 14);
    const formatted = digits
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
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
