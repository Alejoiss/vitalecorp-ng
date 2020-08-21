import { Component, OnInit, ViewEncapsulation, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Artigo } from 'src/app/models/artigo';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { environment } from 'src/environments/environment';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { MetatagsService } from 'src/app/services/metatags/metatags.service';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';

@Component({
    selector: 'app-artigo',
    templateUrl: './artigo.component.html',
    styleUrls: ['./artigo.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class ArtigoComponent implements OnInit, OnDestroy {
    id: number;
    artigo: Artigo;

    constructor(
        private artigoService: ArtigoService,
        private activeRoute: ActivatedRoute,
        private domSanitizer: DomSanitizer,
        private metatagsService: MetatagsService,
        private breadcrumbService: BreadcrumbService
    ) { }

    ngOnInit() {
        this.id = parseInt(this.activeRoute.snapshot.paramMap.get('id'), 10);
        this.getArtigo();
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    }

    getArtigo() {
        this.artigoService.getArtigo(this.id)
            .subscribe(response => {
                this.artigo = response.results[0];
                this.metatagsService.atualizaMetatagsPorArtigo(this.artigo);
                this.breadcrumbService.addRoute([
                    { name: 'Blog', url: '/blog' },
                    { name: this.artigo.titulo }
                ]);
            });
    }

    imagemProduto(imagem: string) {
        return `${environment.url}/images/site/artigo/${imagem}_full.jpg`;
    }

    safeConteudo(): SafeHtml {
        return this.domSanitizer.bypassSecurityTrustHtml(this.artigo.conteudo);
    }

    ngOnDestroy() {
        this.metatagsService.atualizaMetatagsDefault();
    }

    montaTextoCompartilhamento() {
        return encodeURI(this.artigo.titulo + ' | Vitale Corp Agroscience | ' +
            this.linkNoticia());
    }

    linkNoticia() {
        return window.location.origin + '/' + this.artigo.id_artigo + '/' +
            this.artigo.titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }
}
