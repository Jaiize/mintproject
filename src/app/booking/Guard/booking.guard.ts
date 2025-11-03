import { CanDeactivateFn } from '@angular/router';
import { BookingComponent } from '../booking.component';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export const bookingGuard: CanDeactivateFn<BookingComponent> = (component: BookingComponent, currentRoute, currentState, nextState) => {

  if(component.bookingForm.pristine){
    return component.bookingForm.pristine;
  } else {
    inject(MatSnackBar).open('You have unsaved changes!', 'Okay', {duration: 3000})
    return false;
  }
  
  // if(component.bookingForm.pristine){
  //   return true;
  // } else {
  //   inject(MatSnackBar).open('You have unsaved changes!', 'Okay', {duration: 3000})
  //   return false;
  // }

};
