import { AfterViewChecked, ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { NavigationEnd, Router, Event } from '@angular/router';
import { Subscription } from 'rxjs';
import { UtilService } from './services/util/util.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnInit, OnDestroy, AfterViewChecked {
    classe = 'top';
    url: string;
    idioma: string;
    subscription = new Subscription();

    @HostListener('window:scroll') onScroll() {
        this.verificaScroll();
    }

    constructor(
        private router: Router,
        private utilService: UtilService,
        private changeDetectorRef: ChangeDetectorRef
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

    ngAfterViewChecked() {
        this.changeDetectorRef.detectChanges();
    }

    ngOnInit() {
        this.verificaScroll();
        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                })
        );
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

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
