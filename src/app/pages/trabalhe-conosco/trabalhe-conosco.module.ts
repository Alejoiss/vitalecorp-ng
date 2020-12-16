import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IConfig, NgxMaskModule } from 'ngx-mask';
import { ComponentsModule } from 'src/app/components/components.module';
import { DragDropDirective } from 'src/app/directives/drag-drop.directive';

import { TrabalheConoscoRoutingModule } from './trabalhe-conosco-routing.module';
import { TrabalheConoscoComponent } from './trabalhe-conosco/trabalhe-conosco.component';
import { ModalVagaComponent } from '../../components/modal-vaga/modal-vaga.component';

export let options: Partial<IConfig> | (() => Partial<IConfig>) = {};


@NgModule({
    declarations: [
        TrabalheConoscoComponent,
        DragDropDirective,
    ],
    imports: [
        CommonModule,
        TrabalheConoscoRoutingModule,
        ComponentsModule,
        NgxMaskModule.forRoot(options),
        FormsModule,
        ReactiveFormsModule,
    ],
})
export class TrabalheConoscoModule { }
