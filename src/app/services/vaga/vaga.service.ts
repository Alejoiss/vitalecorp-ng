import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Candidato } from 'src/app/models/candidato';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class VagaService {

    constructor(
        private http: HttpClient
    ) { }

    getVagas(): Observable<any> {
        return this.http.get(`${environment.url}api/vaga/list`);
    }

    candidatarSe(candidato: Candidato, vagasSelecionadas: number[]) {
        const formData = new FormData();
        formData.append('nome', candidato.nome);
        formData.append('email', candidato.email);
        formData.append('telefone', candidato.telefone);
        formData.append('arquivo_curriculo', candidato.arquivo_curriculo);
        formData.append('area_interesse', candidato.area_interesse);
        formData.append('vagasSelecionadas', vagasSelecionadas.toString());

        return this.http.post(`${environment.url}api/vaga/cadastro`, formData);
    }
}
