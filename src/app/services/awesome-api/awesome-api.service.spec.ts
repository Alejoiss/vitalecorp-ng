import { TestBed } from '@angular/core/testing';

import { AwesomeApiService } from './awesome-api.service';

describe('AwesomeApiService', () => {
    let service: AwesomeApiService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(AwesomeApiService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
