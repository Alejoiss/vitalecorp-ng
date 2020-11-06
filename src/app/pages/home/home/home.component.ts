import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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
export class HomeComponent implements OnInit {
    artigos: Artigo[] = [];
    culturasHomepage: CulturaHomepage[];

    constructor(
        private router: Router,
        private artigoService: ArtigoService,
        public utilService: UtilService,
        private culturaHomepageService: CulturaHomepageService
    ) { }

    ngOnInit() {
        this.getArtigos();
        this.getCulturasHomepage();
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
}
