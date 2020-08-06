import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RepresentantesRoutingModule } from './representantes-routing.module';
import { RepresentantesComponent } from './representantes/representantes.component';
import { IConfig, NgxMaskModule } from 'ngx-mask';

export let options: Partial<IConfig> | (() => Partial<IConfig>) = {};

@NgModule({
    declarations: [RepresentantesComponent],
    imports: [
        CommonModule,
        RepresentantesRoutingModule,
        NgxMaskModule.forRoot(options),
    ]
})
export class RepresentantesModule { }
