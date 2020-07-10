import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RepresentanteService {

    constructor(
        private http: HttpClient
    ) { }

    getRepresentantes(): Observable<any> {
        return this.http.get(`${environment.url}api/representante/list`);
    }
}
