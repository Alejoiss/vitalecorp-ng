import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IConfig, NgxMaskModule } from 'ngx-mask';
import { ComponentsModule } from 'src/app/components/components.module';

import { RepresentantesRoutingModule } from './representantes-routing.module';
import { RepresentantesComponent } from './representantes/representantes.component';

export let options: Partial<IConfig> | (() => Partial<IConfig>) = {};

@NgModule({
    declarations: [RepresentantesComponent],
    imports: [
        CommonModule,
        RepresentantesRoutingModule,
        NgxMaskModule.forRoot(options),
        ComponentsModule
    ]
})
export class RepresentantesModule { }
