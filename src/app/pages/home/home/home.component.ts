import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NguCarouselConfig } from '@ngu/carousel';
import { Subscription } from 'rxjs';
import { Artigo } from 'src/app/models/artigo';
import { CulturaHomepage } from 'src/app/models/cultura-homepage';
import { Depoimento } from 'src/app/models/depoimento';
import { NossoNumero } from 'src/app/models/nosso-numero';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { CulturaHomepageService } from 'src/app/services/cultura-homepage/cultura-homepage.service';
import { DepoimentoService } from 'src/app/services/depoimento/depoimento.service';
import { NossoNumeroService } from 'src/app/services/nosso-numero/nosso-numero.service';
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
    public carouselTileConfig: NguCarouselConfig = {
        grid: { xs: 1, sm: 1, md: 1, lg: 3, all: 0 },
        speed: 250,
        slide: 1,
        point: {
            visible: false
        },
        interval: { timing: 500000 },
        touch: true,
        loop: true
    };
    depoimentos: Depoimento[] = [];
    nossosNumeros: NossoNumero[] = [];

    constructor(
        private router: Router,
        private artigoService: ArtigoService,
        public utilService: UtilService,
        private culturaHomepageService: CulturaHomepageService,
        private depoimentoService: DepoimentoService,
        private nossoNumeroService: NossoNumeroService
    ) { }

    ngOnInit() {
        this.getArtigos();
        this.getCulturasHomepage();
        this.getDepoimentos();
        this.getNossosNumeros();
        this.depoimentos = this.shuffle(this.depoimentos);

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

    getDepoimentos(): void {
        this.depoimentoService.getDepoimentos()
            .subscribe(depoimentos => this.depoimentos = depoimentos);
    }

    getNossosNumeros(): void {
        this.nossoNumeroService.getNossosNumeros()
            .subscribe(nossosNumeros => this.nossosNumeros = nossosNumeros);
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

    shuffle(array: any[]): any[] {
        let currentIndex = array.length;
        let temporaryValue: number;
        let randomIndex: number;

        // While there remain elements to shuffle...
        while (0 !== currentIndex) {
            // Pick a remaining element...
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex -= 1;

            // And swap it with the current element.
            temporaryValue = array[currentIndex];
            array[currentIndex] = array[randomIndex];
            array[randomIndex] = temporaryValue;
        }

        return array;
    }
}
