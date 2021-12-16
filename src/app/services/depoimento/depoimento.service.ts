import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Depoimento } from 'src/app/models/depoimento';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class DepoimentoService {

    constructor(
        private http: HttpClient
    ) { }

    getDepoimentos(idDepoimento?: number): Observable<Depoimento[]> {
        if (idDepoimento) {
            return this.http.get<Depoimento[]>(`${environment.url}api/depoimento/list/${idDepoimento}`);
        }
        return this.http.get<Depoimento[]>(`${environment.url}api/depoimento/list`);
    }
}
