export interface DadosPessoais {
  nome: string;
  dataNascimento: string;
  cpf: string;
  rg: string;
  estadoCivil: string;
  nacionalidade: string;
  email: string;
  telefone: string;
  nomeConjuge?: string;
  cpfConjuge?: string;
  rgConjuge?: string;
  profissaoConjuge?: string;
  rendaConjuge?: number | null;
}

export type TipoAtividade =
  | 'CLT'
  | 'CLT_E_EMPRESARIO'
  | 'AUTONOMO'
  | 'ATIVIDADE_LIBERAL'
  | 'EMPRESARIO'
  | 'APOSENTADO';

export interface InformacoesProfissionais {
  tipoAtividade: TipoAtividade | '';
  empresa?: string;
  cargo?: string;
  tempoServico?: string;
  rendaMensal?: number | null;
  enderecoTrabalho?: string;
  profissao?: string;
  tempoAtividade?: string;
  rendaMediaMensal?: number | null;
  nomeEmpresa?: string;
  cnpj?: string;
  proLaboreMensal?: number | null;
  rendaAposentadoria?: number | null;
}

export interface Bens {
  possuiImovel: 'sim' | 'nao' | '';
  possuiVeiculo: 'sim' | 'nao' | '';
  descricaoImoveis?: string;
  descricaoVeiculos?: string;
  outrosBens: string;
}

export interface Referencias {
  banco: string;
  agencia: string;
  referenciaPessoal1: string;
  telefoneReferencia: string;
  referenciaPessoal2: string;
}

export interface DespesasMensais {
  aluguelAtual: number | null;
  financiamentos: number | null;
  outrasDespesas: number | null;
}

export type TipoDocumento = 'documentoIdentidade' | 'cpf' | 'comprovanteRenda' | 'comprovanteResidencia';

export interface CadastroCompleto {
  dadosPessoais: DadosPessoais;
  informacoesProfissionais: InformacoesProfissionais;
  bens: Bens;
  referencias: Referencias;
  despesasMensais: DespesasMensais;
}
