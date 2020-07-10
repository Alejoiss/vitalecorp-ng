import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TrabalheConoscoRoutingModule } from './trabalhe-conosco-routing.module';
import { TrabalheConoscoComponent } from './trabalhe-conosco/trabalhe-conosco.component';


@NgModule({
  declarations: [TrabalheConoscoComponent],
  imports: [
    CommonModule,
    TrabalheConoscoRoutingModule
  ]
})
export class TrabalheConoscoModule { }
