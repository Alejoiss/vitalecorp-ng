import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { BannerManutencaoComponent } from './banner-manutencao/banner-manutencao.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { FooterComponent } from './footer/footer.component';
import { LoaderComponent } from './loader/loader.component';
import { NavbarComponent } from './navbar/navbar.component';

@NgModule({
    declarations: [
        FooterComponent,
        LoaderComponent,
        NavbarComponent,
        BreadcrumbComponent,
        BannerManutencaoComponent
    ],
    imports: [
        CommonModule,
        HttpClientModule,
        RouterModule,
    ],
    exports: [
        FooterComponent,
        LoaderComponent,
        NavbarComponent,
        BreadcrumbComponent,
        BannerManutencaoComponent
    ],
})
export class ComponentsModule { }
