import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class WeatherService {

    apiKey = '0093332db5ce43988a301412200112';

    constructor(
        private httpClient: HttpClient
    ) { }

    getPrevisao(lat: number, lon: number) {
        return this.httpClient.get(`${environment.url}api/index/previsao?lat=${lat}&lon=${lon}`);
    }
}
