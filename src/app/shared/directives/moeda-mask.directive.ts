import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** Aplica máscara R$ 0.000,00 ao digitar e mantém o valor numérico no form (number). */
@Directive({
  selector: 'input[appMoedaMask]',
  standalone: true,
  host: { '(blur)': 'onBlur()' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: MoedaMaskDirective, multi: true }]
})
export class MoedaMaskDirective implements ControlValueAccessor {
  private el = inject(ElementRef<HTMLInputElement>);
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  /** Exposto para o host (blur). */
  onBlur(): void {
    this.onTouched();
  }

  private static formatar(val: number): string {
    if (val == null || Number.isNaN(val) || val < 0) return '';
    const parts = val.toFixed(2).replace('.', ',').split(',');
    const intPart = parts[0]!.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `R$ ${intPart},${parts[1]!}`;
  }

  private static parse(val: string): number | null {
    const digits = val.replace(/\D/g, '');
    if (digits.length === 0) return null;
    const num = parseInt(digits, 10) / 100;
    return Number.isNaN(num) ? null : num;
  }

  writeValue(value: number | null): void {
    const input = this.el.nativeElement;
    input.value = value != null && !Number.isNaN(value) ? MoedaMaskDirective.formatar(value) : '';
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement | null)?.value ?? '';
    const num = MoedaMaskDirective.parse(value);
    const formatted = num != null ? MoedaMaskDirective.formatar(num) : '';
    const input = this.el.nativeElement;
    if (input.value !== formatted) input.value = formatted;
    this.onChange(num);
  }

}
