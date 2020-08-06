import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlogRoutingModule } from './blog-routing.module';
import { BlogComponent } from './blog/blog.component';
import { ComponentsModule } from 'src/app/components/components.module';
import { ArtigoComponent } from './artigo/artigo.component';


@NgModule({
    declarations: [BlogComponent, ArtigoComponent],
    imports: [
        CommonModule,
        BlogRoutingModule,
        ComponentsModule
    ]
})
export class BlogModule { }
