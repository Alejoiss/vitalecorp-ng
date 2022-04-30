import { Component, OnInit } from '@angular/core';
import { BreadcrumbService } from 'src/app/services/breadcrumb/breadcrumb.service';

@Component({
    selector: 'app-downloads',
    templateUrl: './downloads.component.html',
    styleUrls: ['./downloads.component.scss']
})
export class DownloadsComponent implements OnInit {

    constructor(
        private breadcrumbService: BreadcrumbService
    ) { }

    ngOnInit() {
        this.breadcrumbService.addRoute([
            {name: 'Downloads'}
        ]);
    }
}
