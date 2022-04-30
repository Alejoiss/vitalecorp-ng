import { Component, OnInit, HostListener } from '@angular/core';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';

@Component({
    selector: 'app-sobre',
    templateUrl: './sobre.component.html',
    styleUrls: ['./sobre.component.scss']
})
export class SobreComponent implements OnInit {
    periodoSelecionado = 2015;

    @HostListener('window:scroll') scrollChanged() {
        this.calculaPeriodoSelecionado();
    }

    constructor(
        private breadcrumbService: BreadcrumbService
    ) { }

    ngOnInit() {
        this.breadcrumbService.addRoute([
            { name: 'Quem somos' }
        ]);
    }

    selecionaPeriodo(periodo: number) {
        const h3 = document.getElementById(periodo.toString());
        const top = h3.getBoundingClientRect().top + window.scrollY - 125;

        window.scrollTo({
            top,
            left: 0,
            behavior: 'smooth'
        });
    }

    calculaPeriodoSelecionado() {
        const h3s = document.getElementsByClassName('h3-anchor');
        let selecionado = 2015;

        // tslint:disable-next-line: prefer-for-of
        for (let i = 0; i < h3s.length; i++) {
            const h3 = h3s[i];
            if (h3.getBoundingClientRect().top < 150) {
                selecionado = parseInt(h3.getAttribute('id'), 10);
            }
        }

        this.periodoSelecionado = selecionado;
    }
}
