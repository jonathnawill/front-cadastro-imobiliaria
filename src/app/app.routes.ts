import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cadastro-locacao' },
  { path: 'cadastro-locacao', loadComponent: () => import('./pages/cadastro-locacao/cadastro-locacao.component').then(m => m.CadastroLocacaoComponent) }
];
