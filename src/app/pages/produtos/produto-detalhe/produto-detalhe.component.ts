import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produto } from 'src/app/models/produto';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-produto-detalhe',
    templateUrl: './produto-detalhe.component.html',
    styleUrls: ['./produto-detalhe.component.scss']
})
export class ProdutoDetalheComponent implements OnInit {
    loading = true;
    idProduto: number;
    produto: Produto;
    imagens = null;
    garantias = [];
    culturas = [];

    constructor(
        private activeRoute: ActivatedRoute,
        private produtoService: ProdutosService
    ) { }

    ngOnInit() {
        this.idProduto = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);

        this.produtoService.getProdutoDetalhe(this.idProduto)
            .subscribe(detalhes => {
                this.loading = false;
                this.produto = detalhes.produto[0];
                this.imagens = detalhes.imagem;
                this.garantias = detalhes.garantia;
                this.culturas = detalhes.cultura;
            });
    }

    imagemProduto(imagem: string) {
        return `${environment.url}/images/site/produto/${imagem}.jpg`;
    }
}
