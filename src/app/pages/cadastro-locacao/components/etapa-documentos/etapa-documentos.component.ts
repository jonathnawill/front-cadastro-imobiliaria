import { Component, output, signal, OnDestroy, computed } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
export interface ArquivosDocumentos {
  documentoIdentidade?: File;
  cpf?: File;
  comprovanteRenda?: File;
  comprovanteResidencia?: File;
}

type TipoDocumento = keyof ArquivosDocumentos;

const TIPOS_IMAGEM = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

@Component({
  selector: 'app-etapa-documentos',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './etapa-documentos.component.html',
  styleUrl: './etapa-documentos.component.scss'
})
export class EtapaDocumentosComponent implements OnDestroy {
  arquivosAlterados = output<ArquivosDocumentos>();

  documentoIdentidade = signal<File | null>(null);
  cpf = signal<File | null>(null);
  comprovanteRenda = signal<File | null>(null);
  comprovanteResidencia = signal<File | null>(null);

  private previewUrls = new Map<TipoDocumento, string>();

  previewDocId = computed(() => this.previewUrl('documentoIdentidade', this.documentoIdentidade()));
  previewCpf = computed(() => this.previewUrl('cpf', this.cpf()));
  previewRenda = computed(() => this.previewUrl('comprovanteRenda', this.comprovanteRenda()));
  previewResidencia = computed(() => this.previewUrl('comprovanteResidencia', this.comprovanteResidencia()));

  ngOnDestroy(): void {
    this.previewUrls.forEach(url => URL.revokeObjectURL(url));
    this.previewUrls.clear();
  }

  private previewUrl(tipo: TipoDocumento, file: File | null): { url: string | null; isImage: boolean; name: string; size: string } | null {
    if (!file) return null;
    const isImage = TIPOS_IMAGEM.includes(file.type);
    let url: string | null = null;
    if (isImage) {
      const old = this.previewUrls.get(tipo);
      if (old) URL.revokeObjectURL(old);
      url = URL.createObjectURL(file);
      this.previewUrls.set(tipo, url);
    }
    const size = file.size < 1024 ? `${file.size} B` : file.size < 1024 * 1024 ? `${(file.size / 1024).toFixed(1)} KB` : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    return { url, isImage, name: file.name, size };
  }

  private emitir(): void {
    this.arquivosAlterados.emit({
      documentoIdentidade: this.documentoIdentidade() ?? undefined,
      cpf: this.cpf() ?? undefined,
      comprovanteRenda: this.comprovanteRenda() ?? undefined,
      comprovanteResidencia: this.comprovanteResidencia() ?? undefined
    });
  }

  onFile(event: Event, tipo: TipoDocumento): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    switch (tipo) {
      case 'documentoIdentidade': this.documentoIdentidade.set(file); break;
      case 'cpf': this.cpf.set(file); break;
      case 'comprovanteRenda': this.comprovanteRenda.set(file); break;
      case 'comprovanteResidencia': this.comprovanteResidencia.set(file); break;
    }
    input.value = '';
    this.emitir();
  }

  getNomeArquivo(tipo: TipoDocumento): string {
    const file = tipo === 'documentoIdentidade' ? this.documentoIdentidade()
      : tipo === 'cpf' ? this.cpf()
      : tipo === 'comprovanteRenda' ? this.comprovanteRenda()
      : this.comprovanteResidencia();
    return file?.name ?? 'Nenhum arquivo selecionado';
  }

  remover(tipo: TipoDocumento): void {
    switch (tipo) {
      case 'documentoIdentidade': this.documentoIdentidade.set(null); break;
      case 'cpf': this.cpf.set(null); break;
      case 'comprovanteRenda': this.comprovanteRenda.set(null); break;
      case 'comprovanteResidencia': this.comprovanteResidencia.set(null); break;
    }
    this.emitir();
  }
}
