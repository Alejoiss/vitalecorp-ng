import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Produto } from 'src/app/models/produto';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class MetatagsService {

    constructor(
        private metaService: Meta,
        private titleService: Title
    ) { }

    atualizaMetatagsPorProduto(produto: Produto) {
        this.titleService.setTitle(`Vitale Corp Agroscience - ${produto.nome}`);
        this.metaService.updateTag({ property: 'og:title', content: `Vitale Corp Agroscience - ${produto.nome}` });
        this.metaService.updateTag({
            property: 'og:url',
            content: `http://vitalecorp.com.br/produto/${produto.id_produto}/${this.produtoAmigavel(produto.nome)}`
        });

        this.metaService.updateTag({ property: 'og:description', content: `${produto.descricao}` });
        this.metaService.updateTag({ property: 'twitter:site',
            content: `http://vitalecorp.com.br/produto/${produto.id_produto}/${this.produtoAmigavel(produto.nome)}` });
        this.metaService.updateTag({ property: 'twitter:title', content: `Vitale Corp Agroscience` });
        this.metaService.updateTag({ property: 'twitter:description', content: `${produto.descricao}` });
    }

    atualizaMetatagsDefault() {
        this.titleService.setTitle(`Vitale Corp Agroscience`);
        this.metaService.updateTag({ property: 'og:title', content: `Vitale Corp Agroscience` });
        this.metaService.updateTag({ property: 'og:url', content: `http://vitalecorp.com.br/` });
        this.metaService.updateTag({
            property: 'og:description',
            content: `Contribuindo com o desenvolvimento sustentável do agronegócio com vasta experiência
            no mercado agrícola, a Vitale Corp Agroscience oferece qualidade e tecnologia de última geração,
            inovando com o melhor conjunto de soluções agronômicas do mercado Sempre ao lado do produtor rural,
            comercializando produtos de alta qualidade, a empresa preza pela utilização de tecnologias adequadas
            e seguras na preservação alimentar e ambiental, contribuindo com a  sustentabilidade do agronegócio.
            Vitale Corp  uma empresa desenvolvida em 3 pilares, tecnologia, qualidade e respeito ao meio ambiente.` });
        this.metaService.updateTag({ property: 'twitter:site', content: `http://www.vitalecorp.com.br/` });
        this.metaService.updateTag({ property: 'twitter:title', content: `Vitale Corp Agroscience` });
        this.metaService.updateTag({
            property: 'twitter:description',
            content: `Contribuindo com o desenvolvimento sustentável do agronegócio com vasta experiência
            no mercado agrícola, a Vitale Corp Agroscience oferece qualidade e tecnologia de última geração,
            inovando com o melhor conjunto de soluções agronômicas do mercado Sempre ao lado do produtor rural,
            comercializando produtos de alta qualidade, a empresa preza pela utilização de tecnologias adequadas
            e seguras na preservação alimentar e ambiental, contribuindo com a  sustentabilidade do agronegócio.
            Vitale Corp  uma empresa desenvolvida em 3 pilares, tecnologia, qualidade e respeito ao meio ambiente.` });
    }

    imagemProduto(imagem: string) {
        return `${environment.url}/images/site/produto/${imagem}.jpg`;
    }

    produtoAmigavel(nome: string) {
        return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-').toLowerCase();
    }
}
