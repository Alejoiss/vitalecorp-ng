import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Representante } from 'src/app/models/representante';
import { RepresentanteService } from 'src/app/services/representante/representante.service';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';

@Component({
    selector: 'app-representantes',
    templateUrl: './representantes.component.html',
    styleUrls: ['./representantes.component.scss']
})
export class RepresentantesComponent implements OnInit {

    representantes: Representante[];
    estados = [];
    nomeEstado = '';

    estadosObject = [
        { nome: 'Acre', sigla: 'AC' },
        { nome: 'Alagoas', sigla: 'AL' },
        { nome: 'Amazonas', sigla: 'AM' },
        { nome: 'Amapá', sigla: 'AP' },
        { nome: 'Bahia', sigla: 'BA' },
        { nome: 'Ceará', sigla: 'CE' },
        { nome: 'Distrito Federal', sigla: 'DF' },
        { nome: 'Espirito Santo', sigla: 'ES' },
        { nome: 'Goiás', sigla: 'GO' },
        { nome: 'Maranhão', sigla: 'MA' },
        { nome: 'Minas Gerais', sigla: 'MG' },
        { nome: 'Mato Grosso do Sul', sigla: 'MS' },
        { nome: 'Mato Grosso', sigla: 'MT' },
        { nome: 'Pará', sigla: 'PA' },
        { nome: 'Paraíba', sigla: 'PB' },
        { nome: 'Pernambuco', sigla: 'PE' },
        { nome: 'Piauí', sigla: 'PI' },
        { nome: 'Paraná', sigla: 'PR' },
        { nome: 'Rio de Janeiro', sigla: 'RJ' },
        { nome: 'Rio Grande do Norte', sigla: 'RN' },
        { nome: 'Rondônia', sigla: 'RO' },
        { nome: 'Roraima', sigla: 'RR' },
        { nome: 'Rio Grande do Sul', sigla: 'RS' },
        { nome: 'Santa Catarina', sigla: 'SC' },
        { nome: 'Sergipe', sigla: 'SE' },
        { nome: 'São Paulo', sigla: 'SP' },
        { nome: 'Tocantins', sigla: 'TO' },
    ];
    representantesSelecionados: Representante[];

    constructor(
        private representanteService: RepresentanteService,
        private breadcrumbService: BreadcrumbService,
        private changeDetectorRef: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.getRepresentantes();

        this.breadcrumbService.addRoute([
            {name: 'Representantes'}
        ]);
    }

    getRepresentantes() {
        this.representanteService.getRepresentantes()
            .subscribe(dados => {
                this.representantes = dados.representantes;
                this.estadoTemRepresentante(dados.estados);
            });
    }

    estadoTemRepresentante(estados) {
        estados.filter((e: any) => this.estados.push(e.sigla));
    }

    telefone(telefone) {
        return telefone.replace(/\D/g, "");
    }

    abrirEstado(uf) {
        this.nomeEstado = '';
        setTimeout(() => {
            this.representantesSelecionados = this.representantes.filter(r => r.sigla === uf);
            this.estadosObject.some(e => {
                if (e.sigla === uf) {
                    this.nomeEstado = e.nome;
                    return false;
                }
            });
            this.changeDetectorRef.detectChanges();
            this.scrollSelecao();
        }, 10);
    }

    scrollSelecao(): void {
        if (window.innerWidth < 768) {
            const target = document.querySelectorAll('.selecao')[0];
            const position = target.getBoundingClientRect();
            const scrollOptions: ScrollToOptions = {
                behavior: 'smooth',
                left: 0,
                top: window.scrollY + position.y - 200
            };
            window.scrollTo(scrollOptions);

        }
    }

    getMask(telefone: string): string {
        const numeros = this.telefone(telefone);

        if (numeros.length === 11) {
            return '(99) 99999-9999';
        } else if (numeros.length === 10) {
            return '(99) 9999-9999';
        } else if (numeros.length === 12) {
            return '+99 (99) 9999-9999'
        } else if (numeros.length === 13) {
            return '+99 (99) 99999-9999'
        }
    }
}
