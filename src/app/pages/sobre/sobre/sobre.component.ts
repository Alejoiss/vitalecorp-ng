import { Component, OnInit } from '@angular/core';
import { BreadcrumbService } from 'src/app/services/breadcrumb.service';

@Component({
    selector: 'app-sobre',
    templateUrl: './sobre.component.html',
    styleUrls: ['./sobre.component.scss']
})
export class SobreComponent implements OnInit {

    constructor(
        private breadcrumbService: BreadcrumbService
    ) { }

    ngOnInit() {
        this.breadcrumbService.addRoute([
            { name: 'Sobre nós' }
        ]);
    }
}
