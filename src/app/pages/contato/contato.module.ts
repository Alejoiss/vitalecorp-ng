import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IConfig, NgxMaskModule } from 'ngx-mask';

import { ContatoRoutingModule } from './contato-routing.module';
import { ContatoComponent } from './contato/contato.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComponentsModule } from 'src/app/components/components.module';

export let options: Partial<IConfig> | (() => Partial<IConfig>) = {};


@NgModule({
    imports: [
        CommonModule,
        ContatoRoutingModule,
        NgxMaskModule.forRoot(options),
        FormsModule,
        ComponentsModule,
        ReactiveFormsModule,
    ],
    declarations: [ContatoComponent]
})
export class ContatoModule { }
