import { Component, input, computed, signal, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CpfMaskDirective } from '../../../../shared/directives/cpf-mask.directive';
import { TelefoneMaskDirective } from '../../../../shared/directives/telefone-mask.directive';
import { MoedaMaskDirective } from '../../../../shared/directives/moeda-mask.directive';
import { DataMaskDirective } from '../../../../shared/directives/data-mask.directive';

const ESTADOS_CIVIS_COM_CONJUGE = ['Casado(a)', 'União estável'];

@Component({
  selector: 'app-etapa-dados-pessoais',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    CpfMaskDirective,
    TelefoneMaskDirective,
    MoedaMaskDirective,
    DataMaskDirective
  ],
  templateUrl: './etapa-dados-pessoais.component.html',
  styleUrl: './etapa-dados-pessoais.component.scss'
})
export class EtapaDadosPessoaisComponent {
  form = input.required<FormGroup>();

  private estadoCivilValue = signal<string>('');

  constructor() {
    effect(() => {
      const f = this.form();
      const ctrl = f?.get('estadoCivil');
      if (!ctrl) return;
      this.estadoCivilValue.set(ctrl.value ?? '');
      const sub = ctrl.valueChanges.subscribe((v: string) => this.estadoCivilValue.set(v ?? ''));
      return () => sub.unsubscribe();
    });
  }

  mostrarConjuge = computed(() => ESTADOS_CIVIS_COM_CONJUGE.includes(this.estadoCivilValue()));
}
