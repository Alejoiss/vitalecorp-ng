import { HttpClient } from '@angular/common/http';
import { Injectable, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CategoriaService {

    categoriaEvent: EventEmitter<number> = new EventEmitter<number>();

    constructor(
        private http: HttpClient
    ) { }

    getCategorias(idCategoria?: number): Observable<any> {
        if (idCategoria) {
            return this.http.get(`${environment.url}api/categoria/list/${idCategoria}`);
        }
        return this.http.get(`${environment.url}api/categoria/list`);
    }
}
