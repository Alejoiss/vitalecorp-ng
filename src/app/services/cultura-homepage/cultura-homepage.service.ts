import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CulturaHomepageService {

    constructor(
        private http: HttpClient
    ) { }

    getCulturas(idCultura?: number): Observable<any> {
        if (idCultura) {
            return this.http.get(`${environment.url}api/cultura-homepage/list/${idCultura}`);
        }
        return this.http.get(`${environment.url}api/cultura-homepage/list`);
    }
}
