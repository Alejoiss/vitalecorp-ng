import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-depoimentos',
    templateUrl: './depoimentos.component.html',
    styleUrls: ['./depoimentos.component.scss']
})
export class DepoimentosComponent {

    @Input() img: string;
    @Input() autor: string;
    @Input() local: string;
    @Input() depoimento: string;
    @Input() fazenda: string;
}
