import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProdutosComponent } from './produtos/produtos.component';
import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe.component';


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
        path: 'destalhes/:id',
        component: ProdutoDetalheComponent
    },
    {
        path: 'detalhes/:id/:nome',
        component: ProdutoDetalheComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdutosRoutingModule { }
