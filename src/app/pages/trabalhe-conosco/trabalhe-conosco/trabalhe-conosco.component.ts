import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { Vaga } from 'src/app/models/vaga';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';
import { UtilService } from 'src/app/services/util/util.service';
import { VagaService } from 'src/app/services/vaga/vaga.service';

import { ModalVagaComponent } from '../../../components/modal-vaga/modal-vaga.component';
import { Candidato } from '../../../models/candidato';

@Component({
    selector: 'app-trabalhe-conosco',
    templateUrl: './trabalhe-conosco.component.html',
    styleUrls: ['./trabalhe-conosco.component.scss']
})
export class TrabalheConoscoComponent implements OnInit, OnDestroy {

    @ViewChild('fileInput', { static: false }) fileInput: ElementRef;
    form: FormGroup;

    vagas: Vaga[];
    loading = true;
    descricaoVaga: SafeHtml = null;
    maskTelefone = '(00) 0000-00009';
    arquivo: File;
    passo = 1;
    vagaNaoEncontrada = false;
    sending: boolean;
    idioma: string;
    subscription = new Subscription();

    constructor(
        public utilService: UtilService,
        private formBuilder: FormBuilder,
        private vagaService: VagaService,
        private domSanitizer: DomSanitizer,
        private toastrService: ToastrService,
        private breadcrumbService: BreadcrumbService,
        private bsModalService: BsModalService
    ) { }

    ngOnInit() {
        this.form = this.formBuilder.group({
            nome: [null, [Validators.required]],
            telefone: [null, [Validators.required]],
            email: [null, [Validators.required, Validators.email]],
            arquivo_curriculo: [null, [Validators.required]],
            area_interesse: [null],
        });

        this.vagaService.getVagas()
            .subscribe(response => {
                this.vagas = response;
                if (!this.vagas.length) {
                    this.proximoPasso();
                }
                this.loading = false;
            });

        this.breadcrumbService.addRoute([
            { name: 'Trabalhe conosco' }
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

    setDescricaoVaga(value: any) {
        this.descricaoVaga = '';

        if (value) {
            this.vagas.forEach(vaga => {
                if (vaga.id_vaga === value) {
                    this.descricaoVaga = this.domSanitizer.bypassSecurityTrustHtml(vaga.descricao);
                }
            });
        }
    }

    setTelefoneValue() {
        const value = this.f.telefone.value;

        if (value.length > 10) {
            this.maskTelefone = '(00) 00000-0000';
        } else {
            this.maskTelefone = '(00) 0000-00009';
        }
    }

    getVagaDescricao(descricao): SafeHtml {
        return this.domSanitizer.bypassSecurityTrustHtml(descricao);
    }

    clickInput() {
        this.fileInput.nativeElement.click();
    }

    enviaArquivo(arquivos: FileList) {
        const extensoesPermitidas = ['pdf', 'doc', 'docx', 'odt'];
        if (arquivos.length) {
            const file = arquivos.item(0);
            if (extensoesPermitidas.includes(file.name.split('.').pop())) {
                this.arquivo = file;
                this.f.arquivo_curriculo.setValue(file);
            } else {
                this.arquivo = null;
                this.f.arquivo_curriculo.setValue(null);
            }
        }
    }

    toggleVaga(vaga: Vaga) {
        this.vagaNaoEncontrada = false;
        vaga.selecionada = !vaga.selecionada;
    }

    toggleVagaNaoEncontrada() {
        this.vagaNaoEncontrada = !this.vagaNaoEncontrada;

        setTimeout(() => {
            this.proximoPasso();
        }, 700);
    }

    get quantidadeVagasSelecionadas() {
        return this.vagas.filter(vaga => vaga.selecionada).length;
    }

    proximoPasso() {
        if (this.quantidadeVagasSelecionadas || this.vagaNaoEncontrada || !this.vagas.length) {
            this.passo = 2;
        } else {
            this.toastrService.warning('Você deve selecionar ao menos umas das opções de vagas disponíveis');
        }
    }

    passoAnterior() {
        this.vagaNaoEncontrada = false;
        this.passo = 1;
    }

    abrirDescricaoVaga(vaga: Vaga) {
        const modal = this.bsModalService.show(ModalVagaComponent, {
            initialState: {
                vaga
            },
            class: 'modal-lg'
        });

        modal.content.onSeleciona.subscribe(
            (selecionada: boolean) => {
                if (selecionada) {
                    vaga.selecionada = true;
                }
            }
        );
    }

    salvar() {
        if (this.form.valid && !this.sending) {
            this.sending = true;
            let candidato = new Candidato();
            candidato = this.form.getRawValue();
            const vagasSelecionadas = this.vagas.filter(v => v.selecionada).map(v => v.id_vaga);
            this.vagaService.candidatarSe(candidato, vagasSelecionadas)
                .subscribe(() => {
                    this.concluiCadastro();
                    this.toastrService.success('Sua inscrição foi concluída com sucesso!');
                }, () => {
                    this.concluiCadastro();
                    this.toastrService.error('Houve um problema ao enviar sua inscrição. Tente novamente mais tarde.');
                });
        } else {
            Object.values(this.form.controls).forEach(control => {
                control.markAsDirty();
            });
        }
    }

    concluiCadastro() {
        this.sending = false;
        this.form.reset();
        this.arquivo = null;
        this.vagaNaoEncontrada = false;
        this.vagas.forEach(v => v.selecionada = false);
        this.passoAnterior();
    }

    placeholders() {
        if (this.idioma === 'pt-br') {
            return {
                email: 'seu@email.com.br',
                representante: 'Ex.: Representante comercial',
            };
        } else if (this.idioma === 'en-us') {
            return {
                email: 'your@email.com',
                representante: 'Ex.: Sales representative',
            };
        } else {
            return {
                email: 'tu@email.com',
                representante: 'Ex.: Representante comercial',
            };
        }
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
