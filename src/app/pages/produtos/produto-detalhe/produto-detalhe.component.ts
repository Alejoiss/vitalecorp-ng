import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';

@Component({
    selector: 'app-produto-detalhe',
    templateUrl: './produto-detalhe.component.html',
    styleUrls: ['./produto-detalhe.component.scss']
})
export class ProdutoDetalheComponent implements OnInit {
    loading = true;
    idProduto: number;

    constructor(
        private activeRoute: ActivatedRoute,
        private produtoService: ProdutosService
    ) { }

    ngOnInit() {
        this.idProduto = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);

        this.produtoService.getProdutoDetalhe(this.idProduto)
            .subscribe(produto => {
                console.log(produto);
            });
    }
}
