import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DownloadsRoutingModule } from './downloads-routing.module';
import { DownloadsComponent } from './downloads/downloads.component';
import { ComponentsModule } from 'src/app/components/components.module';


@NgModule({
    declarations: [DownloadsComponent],
    imports: [
        CommonModule,
        ComponentsModule,
        DownloadsRoutingModule
    ]
})
export class DownloadsModule { }
