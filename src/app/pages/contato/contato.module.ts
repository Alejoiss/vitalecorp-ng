import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ContatoRoutingModule } from './contato-routing.module';
import { ContatoComponent } from './contato/contato.component';


@NgModule({
    imports: [
        CommonModule,
        ContatoRoutingModule
    ],
    declarations: [ContatoComponent]
})
export class ContatoModule { }
