import { Component, HostListener, OnInit, ViewEncapsulation } from '@angular/core';
import { NavigationEnd, Router, Event } from '@angular/router';
import { UtilService } from './services/util/util.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnInit {
    classe = 'top';
    url: string;
    idioma: string;

    @HostListener('window:scroll') onScroll() {
        this.verificaScroll();
    }

    constructor(
        private router: Router,
        private utilService: UtilService
    ) {
        this.router.events.subscribe((event: Event) => {
            if (event instanceof NavigationEnd) {
                this.url = event.url;
                this.verificaScroll();
                window.scrollTo({
                    top: 0,
                    left: 0,
                });
            }
        });
    }

    ngOnInit() {
        this.verificaScroll();
        this.utilService.idiomaEvent
            .subscribe((idioma: string) => {
                this.idioma = idioma;
            });
    }

    verificaScroll() {
        if (this.url && this.url.includes('/blog/')) {
            this.classe = '';
        } else {
            if (window.scrollY >= (window.innerHeight - 200)) {
                this.classe = '';
            } else {
                this.classe = 'top';
            }
        }
    }
}
