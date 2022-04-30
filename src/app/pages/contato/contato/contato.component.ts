import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { Contato } from 'src/app/models/contato';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';
import { ContatoService } from 'src/app/services/contato/contato.service';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-contato',
    templateUrl: './contato.component.html',
    styleUrls: ['./contato.component.scss']
})
export class ContatoComponent implements OnInit, OnDestroy {

    @ViewChild('telefone', { static: true }) telefone: ElementRef;
    form: FormGroup;

    sending = false;
    maskTelefone = '(00) 0000-00009';
    idioma: string;
    subscription = new Subscription();

    constructor(
        private formBuilder: FormBuilder,
        private toastr: ToastrService,
        private contatoService: ContatoService,
        private breadcrumbService: BreadcrumbService,
        private utilService: UtilService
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

        this.subscription.add(
            this.utilService.idiomaEvent
                .subscribe((idioma: string) => {
                    this.idioma = idioma;
                })
        );


        this.idioma = this.utilService.idioma || 'pt-br';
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
                    this.toastr.success(this.mensagens().sucesso);
                }, () => {
                    this.sending = false;
                    // this.form.reset();
                    this.toastr.error(this.mensagens().erro);
                });
        } else {
            Object.values(this.form.controls).forEach(control => {
                control.markAsDirty();
            });
        }
    }

    mensagens() {
        if (this.idioma === 'pt-br') {
            return {
                sucesso: 'Mensagem enviada com sucesso! Aguarde, entraremos em contato o mais rápido possível.',
                erro: 'Houve um problema ao enviar sua mensagem. Tente novamente mais tarde.',
            };
        } else if (this.idioma === 'en-us') {
            return {
                sucesso: 'Message sent successfully! Wait, we will contact you as soon as possible.',
                erro: 'There was a problem sending your message. Try again later.',
            };
        } else {
            return {
                sucesso: 'Mensaje enviado correctamente! Espera, nos pondremos en contacto contigo lo antes posible.',
                erro: 'Hubo un problema al enviar su mensaje. Inténtelo de nuevo más tarde.',
            };
        }
    }

    placeholders() {
        if (this.idioma === 'pt-br') {
            return {
                email: 'seu@email.com.br',
                estado: 'Seu estado',
                cidade: 'Sua cidade',
                mensagem: 'Mensagem'
            };
        } else if (this.idioma === 'en-us') {
            return {
                email: 'your@email.com',
                estado: 'Your state',
                cidade: 'Your city',
                mensagem: 'Message'
            };
        } else {
            return {
                email: 'tu@email.com',
                estado: 'Tu estado',
                cidade: 'Su ciudad',
                mensagem: 'Mensaje'
            };
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
