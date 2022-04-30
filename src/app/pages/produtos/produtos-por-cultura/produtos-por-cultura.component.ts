import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CulturaHomepage } from 'src/app/models/cultura-homepage';
import { Produto } from 'src/app/models/produto';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';
import { CulturaHomepageService } from 'src/app/services/cultura-homepage/cultura-homepage.service';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-produtos-por-cultura',
    templateUrl: './produtos-por-cultura.component.html',
    styleUrls: ['./produtos-por-cultura.component.scss']
})
export class ProdutosPorCulturaComponent implements OnInit, OnDestroy {
    loading = true;
    produtos: Produto[] = [];
    produtosFiltrados: Produto[] = [];
    idCultura: number;
    culturaHomepage: CulturaHomepage;
    idioma: string;
    subscription = new Subscription();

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

    ngOnInit() {
        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                    this.atualizaBreadcrumbs();
                })
        );

        this.idioma = this.utilService.idioma || 'pt-br';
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
                this.atualizaBreadcrumbs();
            });
    }

    atualizaBreadcrumbs() {
        this.breadcrumbService.addRoute([
            { name: this.culturaPorIdioma(this.culturaHomepage) }
        ]);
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

    title() {
        if (this.idioma === 'pt-br') {
            return 'Carregando produtos';
        } else if (this.idioma === 'en-us') {
            return 'Loading products';
        } else {
            return 'Cargando productos';
        }
    }

    placeholder() {
        if (this.idioma === 'pt-br') {
            return 'Encontrar produto';
        } else if (this.idioma === 'en-us') {
            return 'Find product';
        } else {
            return 'Encontrar producto';
        }
    }

    culturaPorIdioma(cultura: CulturaHomepage) {
        if (this.idioma === 'pt-br') {
            return cultura.nome;
        } else if (this.idioma === 'en-us') {
            return cultura.nome_us || cultura.nome;
        } else {
            return cultura.nome_es || cultura.nome;
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
