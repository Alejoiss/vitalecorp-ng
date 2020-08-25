import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produto } from 'src/app/models/produto';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { environment } from 'src/environments/environment';
import { MetatagsService } from 'src/app/services/metatags/metatags.service';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { Categoria } from 'src/app/models/categoria';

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
    categoria: Categoria;

    constructor(
        private activeRoute: ActivatedRoute,
        private produtoService: ProdutosService,
        private metatagsService: MetatagsService,
        private breadcrumbService: BreadcrumbService,
        private categoriaService: CategoriaService
    ) { }

    ngOnInit() {
        this.idProduto = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);

        this.activeRoute.params.subscribe(params => {
            this.idProduto = params.id;
            this.getProduto();
        });
    }

    setBreadcrumb() {
        const urlParams = new URLSearchParams(window.location.search);
        const backTo = parseInt(urlParams.get('backTo'), 10);

        this.getCategoria(backTo);
    }

    getCategoria(idCategoria) {
        if (idCategoria) {
            this.categoriaService.getCategorias(idCategoria)
                .subscribe(categorias => {
                    this.categoria = categorias[0];
                    this.breadcrumbService.addRoute([
                        {
                            name: this.categoria.descricao,
                            url: `/produtos/${this.categoria.id_categoria}/${this.nomeAmigavel(this.categoria.descricao)}`
                        },
                        { name: this.produto.nome }
                    ]);
                });
        } else {
            this.breadcrumbService.addRoute([
                { name: 'Todos os produtos', url: '/produtos' },
                { name: this.produto.nome }
            ]);
        }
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
                this.setBreadcrumb();
            });
    }

    imagemProduto(imagem: string) {
        return `${environment.url}/images/site/produto/${imagem}.jpg`;
    }

    nomeAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }

    ngOnDestroy() {
        this.metatagsService.atualizaMetatagsDefault();
    }
}
