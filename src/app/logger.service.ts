import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
@Injectable()

export class LoggerService {

  constructor() { }

  logg(msg: string){
    console.log(msg);
  } 
  
}
