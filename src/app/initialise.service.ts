import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class InitialiseService {

  config: any

  constructor(private http: HttpClient) { }

  initService(){
    return this.http.get('/assets/config.json').pipe(
      tap((forConfig) => this.config = forConfig)
    )
  }

}


