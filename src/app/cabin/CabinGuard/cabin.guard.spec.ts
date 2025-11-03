import { TestBed } from '@angular/core/testing';
import { CanActivateChildFn } from '@angular/router';

import { cabinGuard } from './cabin.guard';

describe('cabinGuard', () => {
  const executeGuard: CanActivateChildFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => cabinGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
