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
        path: 'produtos-especiais',
        component: ProdutosComponent
    },
    {
        path: 'corretores-de-carencia',
        component: ProdutosComponent
    },
    {
        path: 'inoculantes',
        component: ProdutosComponent
    },
    {
        path: ':id',
        component: ProdutoDetalheComponent
    },
    {
        path: ':id/:nome',
        component: ProdutoDetalheComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdutosRoutingModule { }
