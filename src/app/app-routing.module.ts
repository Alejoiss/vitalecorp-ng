import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {
        path: '', redirectTo: 'inicio', pathMatch: 'full',
    },
    {
        path: 'inicio',
        loadChildren: './pages/home/home.module#HomeModule',
    },
    {
        path: 'sobre',
        loadChildren: './pages/sobre/sobre.module#SobreModule',
    },
    {
        path: 'quem-somos',
        loadChildren: './pages/sobre/sobre.module#SobreModule',
    },
    {
        path: 'produtos',
        loadChildren: './pages/produtos/produtos.module#ProdutosModule',
    },
    {
        path: 'representantes',
        loadChildren: './pages/representantes/representantes.module#RepresentantesModule',
    },
    {
        path: 'downloads',
        loadChildren: './pages/downloads/downloads.module#DownloadsModule',
    },
    {
        path: 'trabalhe-conosco',
        loadChildren: './pages/trabalhe-conosco/trabalhe-conosco.module#TrabalheConoscoModule',
    },
    {
        path: 'contato',
        loadChildren: './pages/contato/contato.module#ContatoModule',
    },
    {
        path: 'blog',
        loadChildren: './pages/blog/blog.module#BlogModule',
    },
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
