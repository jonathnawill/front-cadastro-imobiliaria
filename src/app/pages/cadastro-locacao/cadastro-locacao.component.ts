import { Component, OnInit, signal, ViewChild, computed } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

import { EtapaDadosPessoaisComponent } from './components/etapa-dados-pessoais/etapa-dados-pessoais.component';
import { EtapaInfoProfissionaisComponent } from './components/etapa-info-profissionais/etapa-info-profissionais.component';
import { EtapaBensComponent } from './components/etapa-bens/etapa-bens.component';
import { EtapaReferenciasComponent } from './components/etapa-referencias/etapa-referencias.component';
import { EtapaDespesasComponent } from './components/etapa-despesas/etapa-despesas.component';
import { EtapaDocumentosComponent, ArquivosDocumentos } from './components/etapa-documentos/etapa-documentos.component';

import { CadastroApiService } from '../../services/cadastro-api.service';
import { CadastroCompleto } from '../../models/cadastro.model';
import { cpfValidator, telefoneValidator, formatarDataParaApi } from '../../utils';

@Component({
  selector: 'app-cadastro-locacao',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatStepperModule,
    MatButtonModule,
    MatCardModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatIconModule,
    EtapaDadosPessoaisComponent,
    EtapaInfoProfissionaisComponent,
    EtapaBensComponent,
    EtapaReferenciasComponent,
    EtapaDespesasComponent,
    EtapaDocumentosComponent
  ],
  templateUrl: './cadastro-locacao.component.html',
  styleUrl: './cadastro-locacao.component.scss'
})
export class CadastroLocacaoComponent implements OnInit {
  @ViewChild(MatStepper) stepper!: MatStepper;

  formDadosPessoais!: FormGroup;
  formInfoProfissionais!: FormGroup;
  formBens!: FormGroup;
  formReferencias!: FormGroup;
  formDespesas!: FormGroup;

  arquivos: ArquivosDocumentos = {};
  enviando = signal(false);
  enviadoComSucesso = signal(false);
  readonly TOTAL_ETAPAS = 6;
  selectedIndex = signal(0);
  progresso = computed(() =>
    Math.round(((this.selectedIndex() + 1) / this.TOTAL_ETAPAS) * 100)
  );

  onStepChange(index: number): void {
    this.selectedIndex.set(index);
  }

  novoCadastro(): void {
    this.enviadoComSucesso.set(false);
    this.selectedIndex.set(0);
  }

  constructor(
    private fb: FormBuilder,
    private cadastroApi: CadastroApiService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.formDadosPessoais = this.fb.group({
      nome: ['', Validators.required],
      dataNascimento: ['', Validators.required],
      cpf: ['', [Validators.required, cpfValidator]],
      rg: ['', Validators.required],
      estadoCivil: ['', Validators.required],
      nacionalidade: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', [Validators.required, telefoneValidator]],
      nomeConjuge: [''],
      cpfConjuge: ['', cpfValidator],
      rgConjuge: [''],
      profissaoConjuge: [''],
      rendaConjuge: [null as number | null]
    });
    this.formDadosPessoais.get('estadoCivil')?.valueChanges.subscribe(() => {
      this.atualizarValidadoresConjuge();
    });
    this.atualizarValidadoresConjuge();

    this.formInfoProfissionais = this.fb.group({
      tipoAtividade: ['', Validators.required],
      empresa: [''],
      cargo: [''],
      tempoServico: [''],
      rendaMensal: [null as number | null],
      enderecoTrabalho: [''],
      profissao: [''],
      tempoAtividade: [''],
      rendaMediaMensal: [null as number | null],
      nomeEmpresa: [''],
      cnpj: [''],
      proLaboreMensal: [null as number | null],
      rendaAposentadoria: [null as number | null]
    });
    this.formInfoProfissionais.get('tipoAtividade')?.valueChanges.subscribe(() => {
      this.atualizarValidadoresProfissionais();
    });
    this.atualizarValidadoresProfissionais();

    this.formBens = this.fb.group({
      possuiImovel: ['', Validators.required],
      possuiVeiculo: ['', Validators.required],
      descricaoImoveis: [''],
      descricaoVeiculos: [''],
      outrosBens: ['']
    });

    this.formReferencias = this.fb.group({
      banco: ['', Validators.required],
      agencia: ['', Validators.required],
      referenciaPessoal1: ['', Validators.required],
      telefoneReferencia: ['', [Validators.required, telefoneValidator]],
      referenciaPessoal2: ['']
    });

    this.formDespesas = this.fb.group({
      aluguelAtual: [null as number | null],
      financiamentos: [null as number | null],
      outrasDespesas: [null as number | null]
    });
  }

  private atualizarValidadoresConjuge(): void {
    const f = this.formDadosPessoais;
    const ec = f.get('estadoCivil')?.value;
    const exigeConjuge = ec === 'Casado(a)' || ec === 'União estável';
    const required = [Validators.required];
    f.get('nomeConjuge')?.setValidators(exigeConjuge ? required : []);
    f.get('cpfConjuge')?.setValidators(exigeConjuge ? [Validators.required, cpfValidator] : [cpfValidator]);
    f.get('rgConjuge')?.setValidators(exigeConjuge ? required : []);
    f.updateValueAndValidity({ emitEvent: false });
  }

  private atualizarValidadoresProfissionais(): void {
    const f = this.formInfoProfissionais;
    const tipo = f.get('tipoAtividade')?.value;
    const required = [Validators.required];
    const exigeClt = tipo === 'CLT' || tipo === 'CLT_E_EMPRESARIO';
    const exigeEmpresario = tipo === 'EMPRESARIO' || tipo === 'CLT_E_EMPRESARIO';
    f.get('empresa')?.setValidators(exigeClt ? required : []);
    f.get('cargo')?.setValidators(exigeClt ? required : []);
    f.get('tempoServico')?.setValidators(exigeClt ? required : []);
    f.get('rendaMensal')?.setValidators(exigeClt ? [Validators.required] : []);
    f.get('enderecoTrabalho')?.setValidators(exigeClt ? required : []);
    f.get('profissao')?.setValidators(tipo === 'AUTONOMO' || tipo === 'ATIVIDADE_LIBERAL' ? required : []);
    f.get('tempoAtividade')?.setValidators(tipo === 'AUTONOMO' || tipo === 'ATIVIDADE_LIBERAL' ? required : []);
    f.get('rendaMediaMensal')?.setValidators(tipo === 'AUTONOMO' || tipo === 'ATIVIDADE_LIBERAL' ? [Validators.required] : []);
    f.get('nomeEmpresa')?.setValidators(exigeEmpresario ? required : []);
    f.get('cnpj')?.setValidators(exigeEmpresario ? required : []);
    f.get('proLaboreMensal')?.setValidators(exigeEmpresario ? [Validators.required] : []);
    f.get('rendaAposentadoria')?.setValidators(tipo === 'APOSENTADO' ? [Validators.required] : []);
    f.updateValueAndValidity({ emitEvent: false });
  }

  onArquivosAlterados(arquivos: ArquivosDocumentos): void {
    this.arquivos = arquivos;
  }

  enviar(): void {
    const dados: CadastroCompleto = {
      dadosPessoais: {
        ...this.formDadosPessoais.value,
        dataNascimento: formatarDataParaApi(this.formDadosPessoais.get('dataNascimento')?.value)
      },
      informacoesProfissionais: this.formInfoProfissionais.value,
      bens: this.formBens.value,
      referencias: this.formReferencias.value,
      despesasMensais: this.formDespesas.value
    };

    const { documentoIdentidade, cpf, comprovanteRenda, comprovanteResidencia } = this.arquivos;
    if (!documentoIdentidade || !cpf || !comprovanteRenda || !comprovanteResidencia) {
      this.snackBar.open('Por favor, anexe todos os documentos obrigatórios.', 'Fechar', { duration: 5000 });
      return;
    }

    this.enviando.set(true);
    this.cadastroApi.enviarCadastro(dados, {
      documentoIdentidade,
      cpf,
      comprovanteRenda,
      comprovanteResidencia
    }).subscribe({
      next: (res) => {
        this.enviando.set(false);
        if (res.sucesso) {
          this.enviadoComSucesso.set(true);
          this.stepper.reset();
          this.formDadosPessoais.reset();
          this.formInfoProfissionais.reset();
          this.formBens.reset();
          this.formReferencias.reset();
          this.formDespesas.reset();
          this.arquivos = {};
        } else {
          this.snackBar.open(res.mensagem || 'Erro no envio.', 'Fechar', { duration: 5000 });
        }
      },
      error: (err) => {
        this.enviando.set(false);
        const msg = err.error?.mensagem || err.message || 'Erro ao enviar cadastro. Tente novamente.';
        this.snackBar.open(msg, 'Fechar', { duration: 7000 });
      }
    });
  }
}
