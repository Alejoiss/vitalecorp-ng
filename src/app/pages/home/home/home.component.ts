import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Artigo } from 'src/app/models/artigo';
import { CulturaHomepage } from 'src/app/models/cultura-homepage';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { CulturaHomepageService } from 'src/app/services/cultura-homepage/cultura-homepage.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
    artigos: Artigo[] = [];
    culturasHomepage: CulturaHomepage[];
    idioma: string;
    subscription = new Subscription();

    constructor(
        private router: Router,
        private artigoService: ArtigoService,
        public utilService: UtilService,
        private culturaHomepageService: CulturaHomepageService
    ) { }

    ngOnInit() {
        this.getArtigos();
        this.getCulturasHomepage();

        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                })
        );

        this.idioma = this.utilService.idioma || 'pt-br';
    }

    getArtigos() {
        this.artigoService.getArtigos(1, '')
            .subscribe(response => {
                this.artigos = this.artigos.concat(response.results).slice(0, 3);
            });
    }

    getCulturasHomepage() {
        this.culturaHomepageService.getCulturas()
            .subscribe(culturasHomepage => this.culturasHomepage = culturasHomepage);
    }

    abrirVagas() {
        this.router.navigateByUrl('/trabalhe-conosco');
    }

    abrirRepresentantes() {
        this.router.navigateByUrl('/representantes');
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

    artigoPorIdioma(artigo: Artigo) {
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
