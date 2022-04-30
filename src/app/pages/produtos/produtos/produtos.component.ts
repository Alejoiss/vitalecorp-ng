import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Categoria } from 'src/app/models/categoria';
import { Produto } from 'src/app/models/produto';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-produtos',
    templateUrl: './produtos.component.html',
    styleUrls: ['./produtos.component.scss']
})
export class ProdutosComponent implements OnInit, OnDestroy {

    loading = true;
    produtos: Produto[] = [];
    produtosFiltrados: Produto[] = [];
    idCategoria: number;
    categoria: Categoria;
    idioma: string;
    subscription = new Subscription();

    constructor(
        private produtoService: ProdutosService,
        public router: Router,
        private breadcrumbService: BreadcrumbService,
        private activeRoute: ActivatedRoute,
        private categoriaService: CategoriaService,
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
        this.idCategoria = parseInt(this.activeRoute.snapshot.paramMap.get('idCategoria'), 10);
        this.categoriaService.categoriaEvent.emit(this.idCategoria);
        this.getProdutos();
        this.getCategoria();
    }

    getCategoria() {
        if (this.idCategoria) {
            this.categoriaService.getCategorias(this.idCategoria)
                .subscribe(categorias => {
                    this.categoria = categorias[0];
                    this.atualizaBreadcrumbs();
                });
        } else {
            this.atualizaBreadcrumbs();
        }
    }

    atualizaBreadcrumbs() {
        if (this.idCategoria) {
            this.breadcrumbService.addRoute([
                { name: this.categoriaPorIdioma(this.categoria) }
            ]);
        } else {
            let titulo = '';
            if (this.idioma === 'pt-br') {
                titulo = 'Todos os produtos';
            } else if (this.idioma === 'en-us') {
                titulo = 'All the products';
            } else {
                titulo = 'Todos los productos';
            }
            this.breadcrumbService.addRoute([
                { name: titulo }
            ]);
        }
    }

    getProdutos() {
        this.loading = true;
        this.produtoService.getProdutos(this.idCategoria)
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

    categoriaPorIdioma(categoria: Categoria) {
        if (this.idioma === 'pt-br') {
            return categoria?.descricao;
        } else if (this.idioma === 'en-us') {
            return categoria?.descricao_us || categoria?.descricao;
        } else {
            return categoria?.descricao_es || categoria?.descricao;
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
