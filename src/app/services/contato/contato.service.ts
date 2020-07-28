import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Contato } from 'src/app/models/contato';

@Injectable({
    providedIn: 'root'
})
export class ContatoService {
    constructor(
        private http: HttpClient
    ) { }

    enviaEmail(contato: Contato): Observable<any> {
        const formData = new FormData();
        formData.append('nome', contato.nome);
        formData.append('email', contato.email);
        formData.append('telefone', contato.telefone);
        formData.append('cidade', contato.cidade);
        formData.append('estado', contato.estado);
        formData.append('mensagem', contato.mensagem);
        return this.http.post(`${environment.url}api/contato/send-mail`, formData);
    }
}
