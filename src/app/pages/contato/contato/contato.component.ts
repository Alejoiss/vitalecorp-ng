import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-contato',
    templateUrl: './contato.component.html',
    styleUrls: ['./contato.component.scss']
})
export class ContatoComponent implements OnInit {

    @ViewChild('telefone', { static: true }) telefone: ElementRef;
    form: FormGroup;

    sending = false;
    maskTelefone = '(00) 0000-00009';

    constructor(
        private formBuilder: FormBuilder,
        private toastr: ToastrService
    ) { }

    ngOnInit() {
        this.form = this.formBuilder.group({
            nome: [null, [Validators.required]],
            telefone: [null, [Validators.required]],
            email: [null, [Validators.required, Validators.email]],
            estado: [null, [Validators.required]],
            cidade: [null, [Validators.required]],
            mensagem: [null, [Validators.required]]
        });
    }

    get f() {
        return this.form.controls;
    }

    setTelefoneValue() {
        const value = this.f.telefone.value;

        if (value.length > 10) {
            this.maskTelefone = '(00) 00000-0000';
        } else {
            this.maskTelefone = '(00) 0000-00009';
        }

        console.log(this.f.telefone);
    }

    send() {
        if (this.form.valid && !this.sending) {
            this.sending = true;
        }
    }
}
