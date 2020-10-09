import { Component, Input, OnInit } from '@angular/core';
import { Categoria } from 'src/app/models/categoria';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';
import { UtilService } from 'src/app/services/util/util.service';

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

    constructor(
        private categoriaService: CategoriaService,
        public utilService: UtilService
    ) { }

    ngOnInit() {
        this.categoriaService.getCategorias()
            .subscribe(categorias => this.categorias = categorias);

        this.categoriaService.categoriaEvent
            .subscribe(idCategoria => this.idCategoria = idCategoria);

        this.verificaIdiomaLocalStorage();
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
