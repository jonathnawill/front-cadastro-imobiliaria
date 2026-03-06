import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

/** Aplica máscara (00) 00000-0000 ou (00) 0000-0000 ao digitar. */
@Directive({ selector: 'input[appTelefoneMask]', standalone: true })
export class TelefoneMaskDirective {
  private el = inject(ElementRef<HTMLInputElement>);
  private control = inject(NgControl, { optional: true });

  /** Fixo: (00) 0000-0000 | Celular: (00) 00000-0000 */
  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement | null)?.value ?? '';
    const digits = value.replace(/\D/g, '').slice(0, 11);
    let formatted = '';
    if (digits.length > 0) {
      formatted = `(${digits.slice(0, 2)}`;
      if (digits.length > 2) {
        if (digits.length <= 6) {
          formatted += `) ${digits.slice(2)}`;
        } else if (digits.length <= 10) {
          formatted += `) ${digits.slice(2, 6)}-${digits.slice(6)}`;
        } else {
          formatted += `) ${digits.slice(2, 7)}-${digits.slice(7)}`;
        }
      }
    }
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
