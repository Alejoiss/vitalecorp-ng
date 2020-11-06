import { TestBed } from '@angular/core/testing';

import { CulturaHomepageService } from './cultura-homepage.service';

describe('CulturaHomepageService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CulturaHomepageService = TestBed.get(CulturaHomepageService);
    expect(service).toBeTruthy();
  });
});
