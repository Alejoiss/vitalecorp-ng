import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Artigo } from 'src/app/models/artigo';
import { ArtigoService } from 'src/app/services/artigo/artigo.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
    artigos: Artigo[] = [];

    constructor(
        private artigoService: ArtigoService,
        private router: Router,
        public utilService: UtilService
    ) { }

    ngOnInit() {
        this.getArtigos();
    }

    getArtigos() {
        this.artigoService.getArtigos(1, '')
            .subscribe(response => {
                this.artigos = this.artigos.concat(response.results).slice(0, 3);
            });
    }

    abrirVagas() {
        this.router.navigateByUrl('/trabalhe-conosco');
    }

    abrirRepresentantes() {
        this.router.navigateByUrl('/representantes');
    }
}
