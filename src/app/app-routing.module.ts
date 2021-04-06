import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {
        path: '', redirectTo: 'inicio', pathMatch: 'full',
    },
    {
        path: 'inicio',
        loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule),
    },
    {
        path: 'sobre',
        loadChildren: () => import('./pages/sobre/sobre.module').then(m => m.SobreModule),
    },
    {
        path: 'quem-somos',
        loadChildren: () => import('./pages/sobre/sobre.module').then(m => m.SobreModule),
    },
    {
        path: 'produtos',
        loadChildren: () => import('./pages/produtos/produtos.module').then(m => m.ProdutosModule),
    },
    {
        path: 'representantes',
        loadChildren: () => import('./pages/representantes/representantes.module').then(m => m.RepresentantesModule),
    },
    {
        path: 'downloads',
        loadChildren: () => import('./pages/downloads/downloads.module').then(m => m.DownloadsModule),
    },
    {
        path: 'trabalhe-conosco',
        loadChildren: () => import('./pages/trabalhe-conosco/trabalhe-conosco.module').then(m => m.TrabalheConoscoModule),
    },
    {
        path: 'contato',
        loadChildren: () => import('./pages/contato/contato.module').then(m => m.ContatoModule),
    },
    {
        path: 'blog',
        loadChildren: () => import('./pages/blog/blog.module').then(m => m.BlogModule),
    },
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
    exports: [RouterModule]
})
export class AppRoutingModule { }
