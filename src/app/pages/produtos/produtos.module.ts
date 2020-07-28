import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ComponentsModule } from 'src/app/components/components.module';

import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe.component';
import { ProdutosRoutingModule } from './produtos-routing.module';
import { ProdutosComponent } from './produtos/produtos.component';


@NgModule({
    declarations: [ProdutosComponent, ProdutoDetalheComponent],
    imports: [
        CommonModule,
        ProdutosRoutingModule,
        ComponentsModule
    ]
})
export class ProdutosModule { }
