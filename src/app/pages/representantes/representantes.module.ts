import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RepresentantesRoutingModule } from './representantes-routing.module';
import { RepresentantesComponent } from './representantes/representantes.component';


@NgModule({
  declarations: [RepresentantesComponent],
  imports: [
    CommonModule,
    RepresentantesRoutingModule
  ]
})
export class RepresentantesModule { }
