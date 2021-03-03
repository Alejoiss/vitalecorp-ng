import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NguCarouselModule } from '@ngu/carousel';
import { CarouselModule } from 'ngx-bootstrap/carousel';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { DepoimentosComponent } from './depoimentos/depoimentos.component';


@NgModule({
    declarations: [HomeComponent, DepoimentosComponent],
    imports: [
        CommonModule,
        HomeRoutingModule,
        CarouselModule.forRoot(),
        NguCarouselModule
    ]
})
export class HomeModule { }
