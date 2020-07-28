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

    getProdutos(categoria: number): Observable<any> {
        if (categoria) {
            return this.http.get(`${environment.url}api/produto/list?categoria=${categoria}`);
        }

        return this.http.get(`${environment.url}api/produto/list`);
    }

    getProdutoDetalhe(id: number): Observable<any> {
        return this.http.get(`${environment.url}api/produto/produto-detalhe?id=${id}`);
    }
}
