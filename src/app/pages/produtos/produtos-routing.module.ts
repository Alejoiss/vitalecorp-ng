import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProdutosComponent } from './produtos/produtos.component';
import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe.component';
import { ProdutosPorCulturaComponent } from './produtos-por-cultura/produtos-por-cultura.component';


const routes: Routes = [
    {
        path: '',
        component: ProdutosComponent
    },
    {
        path: ':idCategoria/:descricao',
        component: ProdutosComponent
    },
    {
        path: 'detalhes/:id',
        component: ProdutoDetalheComponent
    },
    {
        path: 'detalhes/:id/:nome',
        component: ProdutoDetalheComponent
    },
    {
        path: 'por-cultura/:idCultura/:nome',
        component: ProdutosPorCulturaComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdutosRoutingModule { }
