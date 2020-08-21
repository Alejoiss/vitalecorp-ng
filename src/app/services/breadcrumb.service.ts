import { Injectable, EventEmitter } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class BreadcrumbService {
    routes = [];
    routesUpdatedEmitter: EventEmitter<any> = new EventEmitter();

    constructor() { }

    addRoute(routes) {
        this.routes = routes;
        this.routesUpdatedEmitter.emit(this.routes);
    }
}
