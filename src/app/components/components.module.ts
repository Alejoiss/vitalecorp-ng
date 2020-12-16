import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FooterComponent } from './footer/footer.component';
import { LoaderComponent } from './loader/loader.component';
import { NavbarComponent } from './navbar/navbar.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';

@NgModule({
    declarations: [
        FooterComponent,
        LoaderComponent,
        NavbarComponent,
        BreadcrumbComponent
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
        BreadcrumbComponent
    ],
})
export class ComponentsModule { }
