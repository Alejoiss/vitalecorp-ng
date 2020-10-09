import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Categoria } from 'src/app/models/categoria';
import { Produto } from 'src/app/models/produto';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-produtos',
    templateUrl: './produtos.component.html',
    styleUrls: ['./produtos.component.scss']
})
export class ProdutosComponent {

    loading = true;
    produtos: Produto[] = [];
    produtosFiltrados: Produto[] = [];
    title = 'Conheça toda a nossa linha de produtos';
    idCategoria: number;
    categoria: Categoria;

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
                    this.breadcrumbService.addRoute([
                        { name: this.categoria.descricao }
                    ]);
                });
        } else {
            this.breadcrumbService.addRoute([
                { name: 'Todos os produtos' }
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
}
