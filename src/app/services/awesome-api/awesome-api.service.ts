import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cambio } from 'src/app/models/cambio';

@Injectable({
    providedIn: 'root'
})
export class AwesomeApiService {

    constructor(
        private httpClient: HttpClient
    ) { }

    getCotacaoDolar(): Observable<Cambio> {
        return this.httpClient.get<Cambio>('https://economia.awesomeapi.com.br/json/last/USD-BRL');
    }
}
