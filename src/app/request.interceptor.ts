import { HttpErrorResponse, HttpHeaders, HttpInterceptorFn } from '@angular/common/http';
import { Component, Inject, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarAction, MatSnackBarConfig, MatSnackBarLabel, MatSnackBarRef } from '@angular/material/snack-bar';
import { throwError, catchError } from 'rxjs';
import { GlobalSessionStorage } from './session.stotage';

export const requestInterceptor: HttpInterceptorFn = (req, next) => {
  
  console.log('Request Interceptor', req);

  // const Gbsession = inject(GlobalSessionStorage)
  // const token = Gbsession.get('Authorization')
  // if (token){
  //   const newRequest = req.clone({headers: req.headers.set('Authorization', token)})
  //   return next(newRequest)
  // }
  // return next(req)


  // const header = req.headers.get('Authorization')
  // if (header){
  //   console.log(header)
  // }

  // const headers = new HttpHeaders({'Token': '45-5d-ds-d5-9q'}) // not compatible here but for component NB: Should be used at API level
  // const header = req.clone({headers: new HttpHeaders({'Token': '45-5d-ds-d5-9q'})})
  const newRequest = req.clone({headers: req.headers.set('Token', '45-5d-ds-d5-9q')})

  if(req.method === 'GET'){
    return next(newRequest);
  }
    return next(req)


};

let backError: string

export const ErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const snack = inject(MatSnackBar)

  return next(req).pipe(catchError((error: HttpErrorResponse) => {
    const errMsg = error.error.message || "Unknown Error";
    const errStatTxt = error.error.statusText // E.g Bad Request
    const errStats = error.error.status // 400 
    const time = error.error.timestamp // time + date
    const path = error.error.path // 'api/auth....'
    backError = errMsg
    // return ([])
    // snack.open(`${errMsg}`, 'Okay', {duration: 5000})
    // snack.openFromComponent(CustomSnackBar, {duration: 60000});
    // snack.openFromComponent(CustomSnackBar, {duration: 60000, panelClass: 'success-snack'});
    snack.openFromComponent(CustomSnackBar, {data: {info: errMsg}, panelClass: 'snacker'});
    return throwError(() => error)
  }))
}


@Component({
  selector: 'ask-custom-snack',
  templateUrl: '../custom-snack.html',
  standalone: true,
  styleUrl: '../custom-snack.scss',
  imports: [MatSnackBarAction, MatSnackBarLabel, MatButtonModule]
})

export class CustomSnackBar {
  private data = inject(MatSnackBarConfig<CustomSnackBar>)
  errorMsg: string = backError
  // errorMsg: string = this.data.data // Not tested yet!

  constructor(@Inject(MatSnackBarRef) private snackBarRef: MatSnackBarRef<CustomSnackBar>){

  }
  

  closeUp(){
    this.snackBarRef.dismissWithAction();
    // Not tested yet!
    // this.snackBarRef.dismiss()
  }

}