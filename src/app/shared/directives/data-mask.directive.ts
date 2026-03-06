import { Directive, ElementRef, HostListener, inject, OnInit, OnDestroy } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({ selector: 'input[appDataMask]', standalone: true })
export class DataMaskDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef<HTMLInputElement>);
  private control = inject(NgControl, { optional: true });
  private sub: (() => void) | null = null;

  private static formatar(digits: string): string {
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
  }

  private static parse(dd: string, mm: string, yy: string): Date | null {
    const d = parseInt(dd, 10);
    const m = parseInt(mm, 10) - 1;
    const y = parseInt(yy, 10);
    if (Number.isNaN(d) || Number.isNaN(m) || Number.isNaN(y)) return null;
    if (y < 1900 || y > 2100 || m < 0 || m > 11 || d < 1 || d > 31) return null;
    const date = new Date(y, m, d);
    if (date.getFullYear() !== y || date.getMonth() !== m || date.getDate() !== d) return null;
    return date;
  }

  private static dateToStr(value: Date): string {
    const d = value.getDate().toString().padStart(2, '0');
    const m = (value.getMonth() + 1).toString().padStart(2, '0');
    const y = value.getFullYear().toString();
    return `${d}/${m}/${y}`;
  }

  ngOnInit(): void {
    const ctrl = this.control?.valueChanges;
    if (ctrl) {
      const sub = ctrl.subscribe((value: unknown) => {
        if (value instanceof Date && !Number.isNaN((value as Date).getTime())) {
          const input = this.el.nativeElement;
          const formatted = DataMaskDirective.dateToStr(value as Date);
          if (input.value !== formatted) input.value = formatted;
        }
      });
      this.sub = () => sub.unsubscribe();
    }
  }

  ngOnDestroy(): void {
    this.sub?.();
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = this.el.nativeElement;
    const value = (event.target as HTMLInputElement | null)?.value ?? '';
    const digits = value.replace(/\D/g, '').slice(0, 8);
    const formatted = DataMaskDirective.formatar(digits);
    if (input.value !== formatted) input.value = formatted;

    let date: Date | null = null;
    if (digits.length === 8) {
      date = DataMaskDirective.parse(
        digits.slice(0, 2),
        digits.slice(2, 4),
        digits.slice(4, 8)
      );
    }
    this.control?.control?.setValue(date, { emitEvent: false });
    if (date) input.value = DataMaskDirective.dateToStr(date);
  }
}
