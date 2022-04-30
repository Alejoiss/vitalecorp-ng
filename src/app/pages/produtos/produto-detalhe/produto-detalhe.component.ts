import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Categoria } from 'src/app/models/categoria';
import { Produto } from 'src/app/models/produto';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { MetatagsService } from 'src/app/services/metatags/metatags.service';
import { ProdutosService } from 'src/app/services/produtos/produtos.service';
import { UtilService } from 'src/app/services/util/util.service';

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
    idioma: string;
    subscription = new Subscription();

    mostradosesha: boolean;
    mostrakg100l: boolean;
    mostralha: boolean;
    mostralts100lts: boolean;
    mostramlha: boolean;
    mostramlhaplantio: boolean;
    mostramlhafoliar: boolean;
    mostradoses100l: boolean;
    mostrakgha: boolean;
    mostraltsha: boolean;
    mostraepoca: boolean;

    garantiasAbertas = false;
    dosagensECulturasAbertas = false;

    constructor(
        private activeRoute: ActivatedRoute,
        private produtoService: ProdutosService,
        private metatagsService: MetatagsService,
        private breadcrumbService: BreadcrumbService,
        private categoriaService: CategoriaService,
        public utilService: UtilService
    ) { }

    ngOnInit() {
        this.idProduto = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);

        this.activeRoute.params.subscribe(params => {
            this.idProduto = params.id;
            this.getProduto();
        });

        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                })
        );

        this.idioma = this.utilService.idioma || 'pt-br';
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
                            url: `/produtos/${this.categoria.id_categoria}/${this.utilService.nomeAmigavel(this.categoria.descricao)}`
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

                this.dosesha();
                this.kg100l();
                this.lha();
                this.lts100lts();
                this.mlha();
                this.mlhaplantio();
                this.mlhafoliar();
                this.doses100l();
                this.kgha();
                this.ltsha();
                this.epoca();
            });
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

    ngOnDestroy() {
        this.metatagsService.atualizaMetatagsDefault();
        this.subscription.unsubscribe();
    }

    dosesha() {
        this.mostradosesha = this.temValor('dosesha');
    }

    kg100l() {
        this.mostrakg100l = this.temValor('kg100l');
    }

    lha() {
        this.mostralha = this.temValor('lha');
    }

    lts100lts() {
        this.mostralts100lts = this.temValor('lts100lts');
    }

    mlha() {
        this.mostramlha = this.temValor('mlha');
    }

    mlhaplantio() {
        this.mostramlhaplantio = this.temValor('mlhaplantio');
    }

    mlhafoliar() {
        this.mostramlhafoliar = this.temValor('mlhafoliar');
    }

    doses100l() {
        this.mostradoses100l = this.temValor('doses100l');
    }

    kgha() {
        this.mostrakgha = this.temValor('kgha');
    }

    ltsha() {
        this.mostraltsha = this.temValor('ltsha');
    }

    epoca() {
        this.mostraepoca = this.temValor('epoca');
    }

    temValor(atributo: string): boolean {
        return this.culturas.some(cultura => {
            return cultura[atributo];
        });
    }

    resetPage() {
        this.loading = true;
    }
}
