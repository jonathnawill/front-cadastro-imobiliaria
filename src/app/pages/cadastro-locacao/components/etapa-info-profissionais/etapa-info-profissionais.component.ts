import { Component, input, computed, signal, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CnpjMaskDirective } from '../../../../shared/directives/cnpj-mask.directive';
import { MoedaMaskDirective } from '../../../../shared/directives/moeda-mask.directive';

@Component({
  selector: 'app-etapa-info-profissionais',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    CnpjMaskDirective,
    MoedaMaskDirective
  ],
  templateUrl: './etapa-info-profissionais.component.html',
  styleUrl: './etapa-info-profissionais.component.scss'
})
export class EtapaInfoProfissionaisComponent {
  form = input.required<FormGroup>();

  private tipoAtividadeValue = signal<string>('');

  constructor() {
    effect(() => {
      const f = this.form();
      const ctrl = f?.get('tipoAtividade');
      if (!ctrl) return;
      this.tipoAtividadeValue.set(ctrl.value ?? '');
      const sub = ctrl.valueChanges.subscribe((v: string) => this.tipoAtividadeValue.set(v ?? ''));
      return () => sub.unsubscribe();
    });
  }

  tipoAtividade = computed(() => this.tipoAtividadeValue());

  isCltOuCltPj = computed(() => {
    const t = this.tipoAtividadeValue();
    return t === 'CLT' || t === 'CLT_E_EMPRESARIO';
  });
  isAutonomoOuLiberal = computed(() => {
    const t = this.tipoAtividadeValue();
    return t === 'AUTONOMO' || t === 'ATIVIDADE_LIBERAL';
  });
  isEmpresarioOuCltPj = computed(() => {
    const t = this.tipoAtividadeValue();
    return t === 'EMPRESARIO' || t === 'CLT_E_EMPRESARIO';
  });
  isAposentado = computed(() => this.tipoAtividadeValue() === 'APOSENTADO');
}
