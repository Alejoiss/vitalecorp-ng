import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Artigo } from 'src/app/models/artigo';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-blog',
    templateUrl: './blog.component.html',
    styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit, OnDestroy {

    page = 1;
    artigos: Artigo[] = [];
    pesquisaSubject: Subject<string> = new Subject<string>();
    textoPesquisa = '';
    total: number;
    loading = true;
    loadingMore = false;
    idioma: string;
    subscription = new Subscription();

    @HostListener('window:scroll') onScroll() {
        this.verificaScroll();
    }

    constructor(
        private artigoService: ArtigoService,
        private breadcrumbService: BreadcrumbService,
        public utilService: UtilService
    ) { }

    ngOnInit() {
        this.getArtigos();
        this.pesquisaSubject
            .pipe(debounceTime(500),
                distinctUntilChanged())
            .subscribe(pesquisa => {
                this.loading = true;
                this.textoPesquisa = pesquisa;
                this.artigos = [];
                this.page = 1;
                this.getArtigos();
            });

        this.breadcrumbService.addRoute([
            { name: 'Blog' }
        ]);

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });

        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                })
        );

        this.idioma = this.utilService.idioma || 'pt-br';
    }

    getArtigos() {
        this.artigoService.getArtigos(this.page, this.textoPesquisa)
            .subscribe(response => {
                this.loading = false;
                this.loadingMore = false;
                this.total = response.count;
                this.artigos = this.artigos.concat(response.results);
            });
    }

    filtrarArtigos(pesquisa: string) {
        this.pesquisaSubject.next(pesquisa);
    }

    verificaScroll() {
        if (!this.loadingMore && this.total > this.artigos.length) {
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 300) {
                this.loadingMore = true;
                this.page++;
                this.getArtigos();
            }
        }
    }

    placeholder() {
        if (this.idioma === 'pt-br') {
            return 'Pesquisar por notícia';
        } else if (this.idioma === 'en-us') {
            return 'Search for news';
        } else {
            return 'Buscar noticias';
        }
    }

    tituloArtigo(artigo: Artigo) {
        if (this.idioma === 'pt-br') {
            return artigo.titulo;
        } else if (this.idioma === 'en-us') {
            return artigo.titulo_us || artigo.titulo;
        } else {
            return artigo.titulo_es || artigo.titulo;
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
