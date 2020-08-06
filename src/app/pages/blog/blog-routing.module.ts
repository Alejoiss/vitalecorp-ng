import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BlogComponent } from './blog/blog.component';
import { ArtigoComponent } from './artigo/artigo.component';


const routes: Routes = [
    {
        path: '',
        component: BlogComponent
    },
    {
        path: ':id',
        component: ArtigoComponent
    },
    {
        path: ':id/:nome',
        component: ArtigoComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BlogRoutingModule { }
