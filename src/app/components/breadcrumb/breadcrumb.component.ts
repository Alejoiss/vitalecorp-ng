import { Component, OnInit } from '@angular/core';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';

@Component({
    selector: 'app-breadcrumb',
    templateUrl: './breadcrumb.component.html',
    styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit {

    routes = [];

    constructor(
        private breadcrumbService: BreadcrumbService
    ) { }

    ngOnInit() {
        this.routes = this.breadcrumbService.routes;
        this.breadcrumbService.routesUpdatedEmitter
            .subscribe(routes => this.routes = routes);
    }
}
