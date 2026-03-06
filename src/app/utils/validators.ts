import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cpfValidator(control: AbstractControl): ValidationErrors | null {
  const cpf = (control.value || '').replace(/\D/g, '');
  if (cpf.length === 0) return null;
  if (cpf.length !== 11) return { cpfInvalido: true };
  if (/^(\d)\1{10}$/.test(cpf)) return { cpfInvalido: true };
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(cpf[i]!, 10) * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== parseInt(cpf[9]!, 10)) return { cpfInvalido: true };
  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(cpf[i]!, 10) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== parseInt(cpf[10]!, 10)) return { cpfInvalido: true };
  return null;
}

export function telefoneValidator(control: AbstractControl): ValidationErrors | null {
  const tel = (control.value || '').replace(/\D/g, '');
  if (tel.length === 0) return null;
  if (tel.length < 10 || tel.length > 11) return { telefoneInvalido: true };
  return null;
}
