import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ComponentsModule } from 'src/app/components/components.module';

import { SobreRoutingModule } from './sobre-routing.module';
import { SobreComponent } from './sobre/sobre.component';


@NgModule({
    declarations: [SobreComponent],
    imports: [
        CommonModule,
        SobreRoutingModule,
        ComponentsModule
    ]
})
export class SobreModule { }
