import { registerLocaleData } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import localeBr from '@angular/common/locales/pt';
import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ModalModule } from 'ngx-bootstrap/modal';
import { IConfig } from 'ngx-mask';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './components/footer/footer.component';
import { ModalRepresentanteComponent } from './components/modal-representante/modal-representante.component';
import { NavbarComponent } from './components/navbar/navbar.component';

export let options: Partial<IConfig> | (() => Partial<IConfig>);
registerLocaleData(localeBr, 'pt');

@NgModule({
    declarations: [
        AppComponent,
        NavbarComponent,
        FooterComponent,
        ModalRepresentanteComponent,
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        RouterModule,
        HttpClientModule,
        ModalModule.forRoot(),
        CarouselModule.forRoot(),
        ToastrModule.forRoot(),
        BrowserAnimationsModule
    ],
    providers: [
        { provide: LOCALE_ID, useValue: 'pt' }
    ],
    bootstrap: [AppComponent],
    entryComponents: [
        ModalRepresentanteComponent
    ]
})
export class AppModule { }
