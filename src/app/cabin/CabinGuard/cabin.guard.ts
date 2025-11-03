import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChildFn, CanActivateFn, RouterStateSnapshot, UrlSegment } from '@angular/router';
import { LoginService } from '../../login/login.service';
import { MatSnackBar } from '@angular/material/snack-bar';

export const cabinGuard: CanActivateChildFn = (childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return inject(LoginService).isLoggedIn;
};

/*
export const cabinGuardMatch: CanMatchFn = (route: Route, segments: UrlSegment[]) => {
  // return inject(LoginService).isAdmin ? true : inject(Router).navigate(['/login'])
  if(inject(LoginService).isAdmin === true){
    return true;
  } else {
    inject(MatSnackBar).open('Oops! only admin can use here!', 'Okay');
    // inject(Router).navigate(['/rooms'])
    return false;
  }

}
*/

export const adderStatus: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  
  if(inject(LoginService).isLoggedIn === true){
    if(inject(LoginService).isAdmin === true){
      return true;
    } else {
      inject(MatSnackBar).open('Oops! only admin can use here!', 'Okay', {duration: 3000});
      return false;
    }
  } else {
    inject(MatSnackBar).open('Please login to access information!', 'Okay', {duration: 3000});
    return false;
  } 


}