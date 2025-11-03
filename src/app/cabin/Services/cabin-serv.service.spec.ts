import { TestBed } from '@angular/core/testing';

import { CabinServService } from './cabin-serv.service';

describe('CabinServService', () => {
  let service: CabinServService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CabinServService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
