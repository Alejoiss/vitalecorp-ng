import { Component, OnInit } from '@angular/core';
import { Categoria } from 'src/app/models/categoria';
import { CategoriaService } from 'src/app/services/categoria/categoria.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

    active = '';
    categorias: Categoria[] = [];
    idCategoria: number;

    constructor(
        private categoriaService: CategoriaService,
    ) { }

    ngOnInit() {
        this.categoriaService.getCategorias()
            .subscribe(categorias => this.categorias = categorias);

        this.categoriaService.categoriaEvent
            .subscribe(idCategoria => this.idCategoria = idCategoria);
    }

    nomeAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }
}
