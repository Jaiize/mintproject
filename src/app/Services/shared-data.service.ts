import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class SharedDataService {

  // _data: Subject<string> = new Subject<string>()
  _data = new Subject<string>()

  subject$ = this._data.asObservable();

  message = new BehaviorSubject<string>('Hi');
  
  // mep: Observable<string> = new Observable<string>() 
  // or 
  // mep = new Observable<string>()

  message$ = this.message.asObservable();

  constructor() { }

  setData(data: string){
    this._data.next(data);
  }

  setMessage(msg: string){
    this.message.next(msg)
  }

}
