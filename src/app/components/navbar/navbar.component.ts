import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { forkJoin, Subscription } from 'rxjs';
import { Cambio } from 'src/app/models/cambio';
import { Categoria } from 'src/app/models/categoria';
import { AwesomeApiService } from 'src/app/services/awesome-api/awesome-api.service';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { OpenStreetService } from 'src/app/services/open-street/open-street.service';
import { UtilService } from 'src/app/services/util/util.service';
import { WeatherService } from 'src/app/services/weather/weather.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
    @Input() classe: string;

    active = '';
    categorias: Categoria[] = [];
    idCategoria: number;
    weather = null;
    idioma: string;
    subscription = new Subscription();

    cambio: Cambio;
    interval: any;
    address: any;

    constructor(
        private categoriaService: CategoriaService,
        public utilService: UtilService,
        private weatherService: WeatherService,
        private awesomeApiService: AwesomeApiService,
        private openStreetService: OpenStreetService
    ) { }

    ngOnInit() {
        this.categoriaService.getCategorias()
            .subscribe(categorias => this.categorias = categorias);

        this.categoriaService.categoriaEvent
            .subscribe(idCategoria => this.idCategoria = idCategoria);

        this.verificaIdiomaLocalStorage();
        this.getPosition();
        this.getCotacaoDolar();

        this.interval = setInterval(() => {
            this.getCotacaoDolar();
        }, 30000);

        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                })
        );

        this.idioma = this.utilService.idioma || 'pt-br';
    }

    getPosition() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                this.getPrevisao(position);
            });
        }
    }

    getCotacaoDolar(): void {
        this.awesomeApiService.getCotacaoDolar()
            .subscribe(response => this.cambio = response);
    }

    getPrevisao(position: any) {
        forkJoin([
            this.weatherService.getPrevisao(position.coords.latitude, position.coords.longitude),
            this.openStreetService.getAddress(position.coords.latitude, position.coords.longitude)
        ]).subscribe(responses => {
            this.weather = responses[0];
            this.address = responses[1];
        });
    }

    verificaIdiomaLocalStorage() {
        const idioma = window.localStorage.getItem('selected-language') || 'pt-br';

        this.selecionaIdioma(idioma);
    }

    selecionaIdioma(idioma: string) {
        window.localStorage.setItem('selected-language', idioma);
        this.utilService.idiomaEvent.emit(idioma);
        this.utilService.idioma = idioma;
    }

    categoriaPorIdioma(categoria: Categoria) {
        if (this.idioma === 'pt-br') {
            return categoria?.descricao;
        } else if (this.idioma === 'en-us') {
            return categoria?.descricao_us || categoria?.descricao;
        } else {
            return categoria?.descricao_es || categoria?.descricao;
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
        if (this.interval) {
            clearInterval(this.interval);
        }
    }
}
