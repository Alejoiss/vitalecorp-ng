import { registerLocaleData } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import localeBr from '@angular/common/locales/pt';
import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ComponentsModule } from './components/components.module';
import { ModalVagaComponent } from './components/modal-vaga/modal-vaga.component';

registerLocaleData(localeBr, 'pt');

@NgModule({
    declarations: [
        AppComponent,
        ModalVagaComponent
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        RouterModule,
        HttpClientModule,
        ModalModule.forRoot(),
        CarouselModule.forRoot(),
        ToastrModule.forRoot(),
        BrowserAnimationsModule,
        ComponentsModule
    ],
    providers: [
        { provide: LOCALE_ID, useValue: 'pt' }
    ],
    bootstrap: [AppComponent],
    entryComponents: [
        ModalVagaComponent
    ]
})
export class AppModule { }
