import { TestBed } from '@angular/core/testing';

import { NossoNumeroService } from './nosso-numero.service';

describe('NossoNumeroService', () => {
  let service: NossoNumeroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NossoNumeroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
