import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class OpenStreetService {

    constructor(
        private httpClient: HttpClient
    ) { }

    getAddress(lat: number, lon: number): Observable<any> {
        return this.httpClient.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
    }
}
