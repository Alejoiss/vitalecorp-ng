import { EventEmitter, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class UtilService {

    idiomaEvent: EventEmitter<string> = new EventEmitter<string>();
    idioma: string;

    nomeAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }

    scapeText(text: string) {
        const textoSemHTML = text.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\\n/g, ' ');
        return textoSemHTML.length > 200 ? (textoSemHTML.substr(0, 200) + '... Ver mais') : textoSemHTML;
    }

    imagemArtigo(imagem: string, extensao: string) {
        return `${environment.url}images/site/artigo/${imagem}.${extensao}`;
    }

    imagemProduto(imagem: string, extensao: string) {
        return `${environment.url}images/site/produto/${imagem}.${extensao}`;
    }

    imagemCulturaHomepage(imagem: string, extensao: string) {
        return `${environment.url}images/site/cultura-homepage/${imagem}.${extensao}`;
    }

    imagemVaga(imagem: string, extensao: string) {
        return `${environment.url}images/site/vaga/${imagem}.${extensao}`;
    }

    imagemDepoimento(imagem: string, extensao: string) {
        return `${environment.url}images/site/depoimento/${imagem}.${extensao}`;
    }
}
