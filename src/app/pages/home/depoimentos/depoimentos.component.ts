import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'app-depoimentos',
    templateUrl: './depoimentos.component.html',
    styleUrls: ['./depoimentos.component.scss']
})
export class DepoimentosComponent implements OnInit {

    @Input() img: string;
    @Input() autor: string;
    @Input() local: string;
    @Input() depoimento: string;
    @Input() fazenda: string;

    constructor() { }

    ngOnInit(): void {
    }

}
