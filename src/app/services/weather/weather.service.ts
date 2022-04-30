import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cambio } from 'src/app/models/cambio';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class WeatherService {

    constructor(
        private httpClient: HttpClient
    ) { }

    getPrevisao(lat: number, lon: number): Observable<Cambio> {
        return this.httpClient.get<Cambio>(`${environment.url}api/index/previsao?lat=${lat}&lon=${lon}`);
    }
}
