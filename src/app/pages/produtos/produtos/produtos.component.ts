import { Component, OnInit } from '@angular/core';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { Produto } from 'src/app/models/produto';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';

@Component({
    selector: 'app-produtos',
    templateUrl: './produtos.component.html',
    styleUrls: ['./produtos.component.scss']
})
export class ProdutosComponent implements OnInit {

    loading = true;
    produtos: Produto[] = [];
    produtosFiltrados: Produto[] = [];
    categoriaId = null;
    title = 'Conheça toda a nossa linha de produtos';

    constructor(
        private produtoService: ProdutosService,
        public router: Router,
        private breadcrumbService: BreadcrumbService
    ) { }

    ngOnInit() {
        if (this.router.url.includes('produtos-especiais')) {
            this.categoriaId = 3;
            this.title = 'Produtos especiais';

            this.breadcrumbService.addRoute([
                { name: 'Produtos especiais' }
            ]);
        } else if (this.router.url.includes('corretores-de-carencia')) {
            this.categoriaId = 5;
            this.title = 'Corretores de carência';

            this.breadcrumbService.addRoute([
                { name: 'Corretores de carência' }
            ]);
        } else if (this.router.url.includes('inoculantes')) {
            this.categoriaId = 6;
            this.title = 'Inoculantes';

            this.breadcrumbService.addRoute([
                { name: 'Inoculantes' }
            ]);
        } else {
            this.breadcrumbService.addRoute([
                { name: 'Todos os produtos' }
            ]);
        }

        this.getProdutos();
    }

    getProdutos() {
        this.produtoService.getProdutos(this.categoriaId)
            .subscribe(produtos => {
                this.produtos = produtos;
                this.produtosFiltrados = produtos;
                this.loading = false;
            });
    }

    imagemProduto(imagem: string) {
        return `${environment.url}/images/site/produto/${imagem}.jpg`;
    }

    filtrarProdutos(valor: string) {
        if (valor) {
            this.produtosFiltrados = this.produtos.filter(produto => produto.nome.toLowerCase().includes(valor.toLowerCase()));
        } else {
            this.produtosFiltrados = this.produtos;
        }
    }

    produtoAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }
}
