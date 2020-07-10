import { Component, OnInit } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
    selector: 'app-modal-representante',
    templateUrl: './modal-representante.component.html',
    styleUrls: ['./modal-representante.component.scss']
})
export class ModalRepresentanteComponent implements OnInit {

    constructor(
        private bsModalRef: BsModalRef
    ) { }

    ngOnInit() {
    }

    closeModal() {
        this.bsModalRef.hide();
    }
}
