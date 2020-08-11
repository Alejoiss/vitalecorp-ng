import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ArtigoService {

    constructor(
        private http: HttpClient
    ) { }

    getArtigos(page: number, pesquisa: string): Observable<any> {
        return this.http.get(`${environment.url}api/artigo/list?page=${page}&pesquisa=${pesquisa}`);
    }

    getArtigo(id: number): Observable<any> {
        return this.http.get(`${environment.url}api/artigo/list/${id}`);
    }
}
