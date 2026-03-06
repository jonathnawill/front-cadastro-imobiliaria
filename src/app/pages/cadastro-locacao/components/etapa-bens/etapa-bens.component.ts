import { Component, input, computed } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';

@Component({
  selector: 'app-etapa-bens',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule],
  templateUrl: './etapa-bens.component.html',
  styleUrl: './etapa-bens.component.scss'
})
export class EtapaBensComponent {
  form = input.required<FormGroup>();

  possuiImovel = computed(() => this.form().get('possuiImovel')?.value === 'sim');
  possuiVeiculo = computed(() => this.form().get('possuiVeiculo')?.value === 'sim');
}
