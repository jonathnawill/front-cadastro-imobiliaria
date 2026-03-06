import { Component, input } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TelefoneMaskDirective } from '../../../../shared/directives/telefone-mask.directive';

@Component({
  selector: 'app-etapa-referencias',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, TelefoneMaskDirective],
  templateUrl: './etapa-referencias.component.html',
  styleUrl: './etapa-referencias.component.scss'
})
export class EtapaReferenciasComponent {
  form = input.required<FormGroup>();
}
