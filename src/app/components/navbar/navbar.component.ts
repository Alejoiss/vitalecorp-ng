import { Component } from '@angular/core';
import { Event, NavigationEnd, Router } from '@angular/router';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {

    active = '';

    constructor(
        private router: Router
    ) {
        this.router.events.subscribe(event => this.verificaUrl(event));
    }

    verificaUrl(event: Event): void {
        if (event instanceof NavigationEnd) {
            if (event.url.includes('/produtos')) {
                this.active = 'produtos';
                if (event.url.includes('/produtos-especiais')) {
                    this.active = 'especiais';
                } else if (event.url.includes('/corretores-de-carencia')) {
                    this.active = 'corretores';
                } else if (event.url.includes('/inoculantes')) {
                    this.active = 'inoculantes';
                }
            }
        }
    }
}
