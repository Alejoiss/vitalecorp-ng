import { Component, OnInit, Host, HostListener } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Artigo } from 'src/app/models/artigo';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { environment } from 'src/environments/environment';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';

@Component({
    selector: 'app-blog',
    templateUrl: './blog.component.html',
    styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {

    page = 1;
    artigos: Artigo[] = [];
    pesquisaSubject: Subject<string> = new Subject<string>();
    textoPesquisa = '';
    total: number;
    loading = true;
    loadingMore = false;

    @HostListener('window:scroll') onScroll() {
        this.verificaScroll();
    }

    constructor(
        private artigoService: ArtigoService,
        private breadcrumbService: BreadcrumbService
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
            {name: 'Blog'}
        ]);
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

    scapeText(text: string) {
        const textoSemHTML = text.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\\n/g, ' ');
        return textoSemHTML.length > 200 ? (textoSemHTML.substr(0, 200) + '... Ver mais') : textoSemHTML;
    }

    filtrarArtigos(pesquisa: string) {
        this.pesquisaSubject.next(pesquisa);
    }

    imagemArtigo(imagem: string) {
        return `${environment.url}/images/site/artigo/${imagem}.jpg`;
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

    artigoAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }
}
