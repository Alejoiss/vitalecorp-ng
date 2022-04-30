import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NossoNumero } from 'src/app/models/nosso-numero';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NossoNumeroService {

    constructor(
        private http: HttpClient
    ) { }

    getNossosNumeros(idNossoNumero?: number): Observable<NossoNumero[]> {
        if (idNossoNumero) {
            return this.http.get<NossoNumero[]>(`${environment.url}api/nosso-numero/list/${idNossoNumero}`);
        }
        return this.http.get<NossoNumero[]>(`${environment.url}api/nosso-numero/list`);
    }
}
