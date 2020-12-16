import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Contato } from 'src/app/models/contato';
import { ContatoService } from 'src/app/services/contato/contato.service';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';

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
        private toastr: ToastrService,
        private contatoService: ContatoService,
        private breadcrumbService: BreadcrumbService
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

        this.breadcrumbService.addRoute([
            { name: 'Contato' }
        ]);
    }

    get f() {
        return this.form.controls;
    }

    setTelefoneValue() {
        const value = this.f.telefone.value;

        if (value) {
            if (value.length > 10) {
                this.maskTelefone = '(00) 00000-0000';
            } else {
                this.maskTelefone = '(00) 0000-00009';
            }
        }
    }

    send() {
        if (this.form.valid && !this.sending) {
            this.sending = true;
            let contato = new Contato();
            contato = this.form.getRawValue();
            this.contatoService.enviaEmail(contato)
                .subscribe(() => {
                    this.sending = false;
                    // this.form.reset();
                    this.toastr.success('Mensagem enviada com sucesso! Aguarde, entraremos em contato o mais rápido possível.');
                }, () => {
                    this.sending = false;
                    // this.form.reset();
                    this.toastr.error('Houve um problema ao enviar sua mensagem. Tente novamente mais tarde.');
                });
        } else {
            Object.values(this.form.controls).forEach(control => {
                control.markAsDirty();
            });
        }
    }
}
