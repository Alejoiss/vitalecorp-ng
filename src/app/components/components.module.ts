import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FooterComponent } from './footer/footer.component';
import { LoaderComponent } from './loader/loader.component';
import { ModalRepresentanteComponent } from './modal-representante/modal-representante.component';
import { NavbarComponent } from './navbar/navbar.component';

@NgModule({
    declarations: [
        FooterComponent,
        LoaderComponent,
        ModalRepresentanteComponent,
        NavbarComponent
    ],
    imports: [
        CommonModule,
        HttpClientModule,
        RouterModule,
    ],
    exports: [
        FooterComponent,
        LoaderComponent,
        NavbarComponent
    ],
    entryComponents: [
        ModalRepresentanteComponent
    ]
})
export class ComponentsModule { }
