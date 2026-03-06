import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CadastroCompleto } from '../models/cadastro.model';

export interface EnvioCadastroResponse {
  mensagem: string;
  sucesso: boolean;
}

@Injectable({ providedIn: 'root' })
export class CadastroApiService {
  private readonly baseUrl = '/api/cadastro';

  constructor(private http: HttpClient) {}

  enviarCadastro(
    dados: CadastroCompleto,
    arquivos: {
      documentoIdentidade?: File;
      cpf?: File;
      comprovanteRenda?: File;
      comprovanteResidencia?: File;
    }
  ): Observable<EnvioCadastroResponse> {
    const formData = new FormData();
    formData.append('dados', new Blob([JSON.stringify(dados)], { type: 'application/json' }));

    if (arquivos.documentoIdentidade) formData.append('documentoIdentidade', arquivos.documentoIdentidade);
    if (arquivos.cpf) formData.append('cpf', arquivos.cpf);
    if (arquivos.comprovanteRenda) formData.append('comprovanteRenda', arquivos.comprovanteRenda);
    if (arquivos.comprovanteResidencia) formData.append('comprovanteResidencia', arquivos.comprovanteResidencia);

    return this.http.post<EnvioCadastroResponse>(`${this.baseUrl}/enviar`, formData);
  }
}
