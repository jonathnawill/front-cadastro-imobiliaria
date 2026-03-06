import { Component, input } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MoedaMaskDirective } from '../../../../shared/directives/moeda-mask.directive';

@Component({
  selector: 'app-etapa-despesas',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MoedaMaskDirective],
  templateUrl: './etapa-despesas.component.html',
  styleUrl: './etapa-despesas.component.scss'
})
export class EtapaDespesasComponent {
  form = input.required<FormGroup>();
}
