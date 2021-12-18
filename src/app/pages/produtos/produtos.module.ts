import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ComponentsModule } from 'src/app/components/components.module';

import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe.component';
import { ProdutosPorCulturaComponent } from './produtos-por-cultura/produtos-por-cultura.component';
import { ProdutosRoutingModule } from './produtos-routing.module';
import { ProdutosComponent } from './produtos/produtos.component';


@NgModule({
    declarations: [ProdutosComponent, ProdutoDetalheComponent, ProdutosPorCulturaComponent],
    imports: [
        CommonModule,
        ProdutosRoutingModule,
        CarouselModule.forRoot(),
        ComponentsModule
    ]
})
export class ProdutosModule { }
