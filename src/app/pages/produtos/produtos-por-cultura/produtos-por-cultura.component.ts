import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CulturaHomepage } from 'src/app/models/cultura-homepage';
import { Produto } from 'src/app/models/produto';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';
import { CulturaHomepageService } from 'src/app/services/cultura-homepage/cultura-homepage.service';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-produtos-por-cultura',
    templateUrl: './produtos-por-cultura.component.html',
    styleUrls: ['./produtos-por-cultura.component.scss']
})
export class ProdutosPorCulturaComponent {
    loading = true;
    produtos: Produto[] = [];
    produtosFiltrados: Produto[] = [];
    title = 'Todos os produtos para a sua cultura';
    idCultura: number;
    culturaHomepage: CulturaHomepage;

    constructor(
        private produtoService: ProdutosService,
        public router: Router,
        private breadcrumbService: BreadcrumbService,
        private activeRoute: ActivatedRoute,
        private culturaHomepageService: CulturaHomepageService,
        public utilService: UtilService
    ) {
        this.activeRoute.params.subscribe(() => {
            this.verificaUrl();
        });
    }

    verificaUrl(): void {
        this.idCultura = parseInt(this.activeRoute.snapshot.paramMap.get('idCultura'), 10);
        this.getProdutos();
        this.getCultura();
    }

    getCultura() {
        this.culturaHomepageService.getCulturas(this.idCultura)
            .subscribe(culturaHomepage => {
                this.culturaHomepage = culturaHomepage[0];
                this.breadcrumbService.addRoute([
                    { name: this.culturaHomepage.nome }
                ]);
            });
    }

    getProdutos() {
        this.loading = true;
        this.produtoService.getProdutosPorCultura(this.idCultura)
            .subscribe(produtos => {
                this.produtos = produtos;
                this.produtosFiltrados = produtos;
                this.loading = false;
            });
    }

    filtrarProdutos(valor: string) {
        if (valor) {
            this.produtosFiltrados = this.produtos.filter(produto => produto.nome.toLowerCase().includes(valor.toLowerCase()));
        } else {
            this.produtosFiltrados = this.produtos;
        }
    }
}
