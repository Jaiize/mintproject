import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanDeactivateFn, RouterStateSnapshot } from '@angular/router';

import { bookingGuard } from './booking.guard';
import { BookingComponent } from '../booking.component';

describe('bookingGuard', () => {
  const executeGuard: CanDeactivateFn<BookingComponent> = (component: BookingComponent, currentRoute: ActivatedRouteSnapshot, currentState: RouterStateSnapshot, nextState: RouterStateSnapshot) => 
      TestBed.runInInjectionContext(() => bookingGuard(component, currentRoute, currentState, nextState));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
