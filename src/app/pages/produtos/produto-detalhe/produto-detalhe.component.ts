import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produto } from 'src/app/models/produto';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { environment } from 'src/environments/environment';
import { MetatagsService } from 'src/app/services/metatags/metatags.service';

@Component({
    selector: 'app-produto-detalhe',
    templateUrl: './produto-detalhe.component.html',
    styleUrls: ['./produto-detalhe.component.scss']
})
export class ProdutoDetalheComponent implements OnInit, OnDestroy {
    loading = true;
    idProduto: number;
    produto: Produto;
    imagens = null;
    garantias = [];
    culturas = [];
    relacionados = [];

    constructor(
        private activeRoute: ActivatedRoute,
        private produtoService: ProdutosService,
        private metatagsService: MetatagsService
    ) {}

    ngOnInit() {
        this.idProduto = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);

        this.activeRoute.params.subscribe(params => {
            this.idProduto = params.id;
            this.getProduto();
        });
    }

    getProduto() {
        window.scrollTo({
            top: 300,
            left: 0,
            behavior: 'smooth'
        });
        this.loading = true;
        this.produtoService.getProdutoDetalhe(this.idProduto)
            .subscribe(detalhes => {
                this.loading = false;
                this.produto = detalhes.produto[0];
                this.imagens = detalhes.imagem;
                this.garantias = detalhes.garantia;
                this.culturas = detalhes.cultura;
                this.relacionados = detalhes.relacionados;
                this.metatagsService.atualizaMetatagsPorProduto(this.produto);
            });
    }

    imagemProduto(imagem: string) {
        return `${environment.url}/images/site/produto/${imagem}.jpg`;
    }

    produtoAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }

    ngOnDestroy() {
        this.metatagsService.atualizaMetatagsDefault();
    }
}
