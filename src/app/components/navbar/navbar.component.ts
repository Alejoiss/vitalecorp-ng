import { Component, Input, OnInit } from '@angular/core';
import { Categoria } from 'src/app/models/categoria';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { UtilService } from 'src/app/services/util/util.service';
import { WeatherService } from 'src/app/services/weather/weather.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

    @Input() classe: string;

    active = '';
    categorias: Categoria[] = [];
    idCategoria: number;
    weather = null;

    constructor(
        private categoriaService: CategoriaService,
        public utilService: UtilService,
        private weatherService: WeatherService
    ) { }

    ngOnInit() {
        this.categoriaService.getCategorias()
            .subscribe(categorias => this.categorias = categorias);

        this.categoriaService.categoriaEvent
            .subscribe(idCategoria => this.idCategoria = idCategoria);

        this.verificaIdiomaLocalStorage();

        this.getPrevisaoDoTempo();
    }

    getPrevisaoDoTempo() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                this.showPosition(position);
            });
        }
    }

    showPosition(position: Position) {
        this.weatherService.getPrevisao(position.coords.latitude, position.coords.longitude)
            .subscribe(response => {
                this.weather = response;
            });
    }

    verificaIdiomaLocalStorage() {
        const idioma = window.localStorage.getItem('selected-language') || 'pt-br';

        this.selecionaIdioma(idioma);
    }

    selecionaIdioma(idioma: string) {
        window.localStorage.setItem('selected-language', idioma);
        this.utilService.idiomaEvent.emit(idioma);
    }
}
