import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
import { Vaga } from 'src/app/models/vaga';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-modal-vaga',
    templateUrl: './modal-vaga.component.html',
    styleUrls: ['./modal-vaga.component.scss']
})
export class ModalVagaComponent implements OnInit {

    @Input() vaga: Vaga;
    onSeleciona: Subject<boolean>;
    idioma: string;

    constructor(
        public utilService: UtilService,
        private bsModalRef: BsModalRef,
        private domSanitizer: DomSanitizer
    ) { }

    ngOnInit() {
        this.onSeleciona = new Subject();
        this.idioma = this.utilService.idioma || 'pt-br';
    }

    closeModal(selecionada = false) {
        this.onSeleciona.next(selecionada);
        this.bsModalRef.hide();
    }

    getVagaDescricao(): SafeHtml {
        let vaga = this.vaga.descricao;
        if (this.idioma === 'en-us') {
            vaga = this.vaga.descricao_us || this.vaga.descricao;
        } else if (this.idioma === 'es') {
            vaga = this.vaga.descricao_es || this.vaga.descricao;
        }
        return this.domSanitizer.bypassSecurityTrustHtml(vaga);
    }
}
