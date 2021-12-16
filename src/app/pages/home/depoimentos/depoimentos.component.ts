import { Component, Input } from '@angular/core';
import { Depoimento } from 'src/app/models/depoimento';
import { UtilService } from 'src/app/services/util/util.service';

@Component({
    selector: 'app-depoimentos',
    templateUrl: './depoimentos.component.html',
    styleUrls: ['./depoimentos.component.scss']
})
export class DepoimentosComponent {

    constructor(
        public utilService: UtilService
    ) {}

    @Input() depoimento: Depoimento;
}
