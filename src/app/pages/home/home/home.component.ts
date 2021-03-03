import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NguCarouselConfig } from '@ngu/carousel';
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
    public carouselTileConfig: NguCarouselConfig = {
        grid: { xs: 1, sm: 1, md: 1, lg: 3, all: 0 },
        speed: 250,
        slide: 1,
        point: {
            visible: false
        },
        interval: { timing: 5000 },
        touch: true,
        loop: true
    };
    depoimentos = [
        {
            img: '/assets/images/depoimentos/edelson-ferreira-da-silva.jpg',
            autor: 'Edelson Ferreira da Silva',
            local: 'Ouro Branco Rep Guaira - SP',
            depoimento: `Na safra 2020/21 fizemos uma grande parceiria com a Vitale Corp. A linha de Produtos
            Biológicos nos possibilitou abrir um leque no mercado agricola e nos proporcionou uma
            experiência, pois a linha deles é bem completa e tem um portfólio bem variado!
            E cada dia estamos crescendo juntos mais e mais!!! Eu Edelson estou bastante satisfeito com o
            trabalho da Vitale e com todos os produtos que estamos trabalhando.
            <br>
            Parabéns Vitale!`
        },
        {
            img: '/assets/images/depoimentos/paulino-das-neves.jpg',
            autor: 'Paulino das Neves',
            local: 'Cabeceiras - GO',
            depoimento: `Estou satisfeito com os produtos da Vitale Corp. Facilitou meu operacional e mostrou um
            potencial que não vi nas últimas safras com a mesma cultivar e área semeada. Assistência e
            produtos de excelência.`
        },
        {
            img: '/assets/images/depoimentos/santiago-gabriel-silva-borges.jpg',
            autor: 'Santiago Gabriel Silva Borges',
            local: 'Rio Verde - GO',
            depoimento: `Usei Revigori da vitale na segunda e na terceira aplicação de fungicidas usando 0.8 por
            hectare. Obtive um ótimo resultado, pois na primeira a soja havia passsado por um severo
            estresse hídrico de 22 dias. Pois percebi uma grande melhora tanto no crescimento quanto nas
            folhas. Pois nas partes que estava bem amarela houve uma ótima melhora.`
        },
        {
            img: '/assets/images/depoimentos/vilmar-alberti.jpg',
            autor: 'Vilmar Alberti',
            local: 'Currais - PI',
            depoimento: `Com uso do Max Agri da Vitale, em apenas 4 dias após aplicação notamos um resultado
            nítido na coloração da Soja, suprindo as necessidades nutricionais melhorando nossos reaultados.`,
            fazenda: 'Serra do Piraja'
        },
    ]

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
