import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ProdutosService {

    constructor(
        private http: HttpClient
    ) { }

    getProdutos(idCategoria: number): Observable<any> {
        if (idCategoria) {
            return this.http.get(`${environment.url}api/produto/list?idCategoria=${idCategoria}`);
        }

        return this.http.get(`${environment.url}api/produto/list`);
    }

    getProdutosPorCultura(idCultura: number): Observable<any> {
        return this.http.get(`${environment.url}api/produto/list-por-cultura?idCultura=${idCultura}`);
    }

    getProdutoDetalhe(id: number): Observable<any> {
        return this.http.get(`${environment.url}api/produto/produto-detalhe?id=${id}`);
    }
}
