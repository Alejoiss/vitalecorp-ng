import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Artigo } from 'src/app/models/artigo';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';
import { MetatagsService } from 'src/app/services/metatags/metatags.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-artigo',
    templateUrl: './artigo.component.html',
    styleUrls: ['./artigo.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class ArtigoComponent implements OnInit, OnDestroy {
    id: number;
    artigo: Artigo;
    subscription = new Subscription();
    idioma: string;

    constructor(
        private artigoService: ArtigoService,
        private activeRoute: ActivatedRoute,
        private domSanitizer: DomSanitizer,
        private metatagsService: MetatagsService,
        private breadcrumbService: BreadcrumbService,
        public utilService: UtilService
    ) { }

    ngOnInit() {
        this.id = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);
        this.getArtigo();
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });

        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                    this.atualizaBreadcrumbs();
                })
        );

        this.idioma = this.utilService.idioma || 'pt-br';
    }

    getArtigo() {
        this.artigoService.getArtigo(this.id)
            .subscribe(response => {
                this.artigo = response.results[0];
                this.metatagsService.atualizaMetatagsPorArtigo(this.artigo);
                this.atualizaBreadcrumbs();
            });
    }

    atualizaBreadcrumbs() {
        this.breadcrumbService.addRoute([
            { name: 'Blog', url: '/blog' },
            { name: this.tituloArtigoPorIdioma() }
        ]);
    }

    safeConteudo(): SafeHtml {
        return this.domSanitizer.bypassSecurityTrustHtml(this.conteudoArtigoPorIdioma());
    }

    ngOnDestroy() {
        this.metatagsService.atualizaMetatagsDefault();
    }

    montaTextoCompartilhamento() {
        return encodeURI(this.tituloArtigoPorIdioma() + ' | Vitale Corp Agroscience | ' +
            this.linkNoticia());
    }

    linkNoticia() {
        return window.location.origin + '/' + this.artigo.id_artigo + '/' +
            this.tituloArtigoPorIdioma().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }

    tituloArtigoPorIdioma(): string {
        if (this.idioma === 'pt-br') {
            return this.artigo.titulo;
        } else if (this.idioma === 'en-us') {
            return this.artigo.titulo_us || this.artigo.titulo;
        } else {
            return this.artigo.titulo_es || this.artigo.titulo;
        }
    }

    conteudoArtigoPorIdioma() {
        if (this.idioma === 'pt-br') {
            return this.artigo.conteudo;
        } else if (this.idioma === 'en-us') {
            return this.artigo.conteudo_us || this.artigo.conteudo;
        } else {
            return this.artigo.conteudo_es || this.artigo.conteudo;
        }
    }
}
