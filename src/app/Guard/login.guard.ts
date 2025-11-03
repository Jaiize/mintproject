import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot, UrlSegment } from '@angular/router';
import { LoginService } from '../login/login.service';
import { Inject, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';


export const loginGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  // return inject(LoginService).isLoggedIn ? true : inject(Router).navigate(['/login'])

  if(inject(LoginService).isLoggedIn === true){
    return true
  } else {
    inject(MatSnackBar).open('Please Login to access information!', 'Continue', {duration: 3000})
    inject(Router).navigate(['/login'])
    return false;
  }
  
};

/**
 * Only for login page: To deactivate the accessibility of the login page after a succesful login
 */
export const forLoginPage: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  // return inject(LoginService).login() ? true : false
  if(inject(LoginService).isLoggedIn === true){
    inject(MatSnackBar).open('You\'re logged in already!', 'Continue', {duration: 3000})
    return false;
  } else {
    return true;
  }
}

