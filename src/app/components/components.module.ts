import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FooterComponent } from './footer/footer.component';
import { LoaderComponent } from './loader/loader.component';
import { ModalRepresentanteComponent } from './modal-representante/modal-representante.component';
import { NavbarComponent } from './navbar/navbar.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';

@NgModule({
    declarations: [
        FooterComponent,
        LoaderComponent,
        ModalRepresentanteComponent,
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
    entryComponents: [
        ModalRepresentanteComponent
    ]
})
export class ComponentsModule { }
