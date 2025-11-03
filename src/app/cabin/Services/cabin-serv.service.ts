import { Inject, Injectable, inject } from '@angular/core';
import { RoomsList } from '../../Roomie';
import { masterAppConfig } from '../../AppConfig/appconfig.service';
import { AppConfig } from '../../AppConfig/appconfig.interface';
import { HttpClient, HttpRequest } from '@angular/common/http';
import { shareReplay, take } from 'rxjs';
import { signUp } from '../../company/company.component';


// @Injectable()

@Injectable({
  providedIn: 'root',
})

export class CabinServService {
  
  
  //theHeader = new HttpHeaders({'token': '7F-58-GD-29-E8-C6-FK-1L'})
  
  // A way to send just one request and catch once for multiple tags for the same selector
  // In other words shareReplay() saves the response data (1 means the last data, 3 means the last three data) gotten from backend,
  // so it's available to anyone in need without sending a request to the backend for it. 
  getRooms$ = this.http.get<RoomsList[]>('/api/rooms').pipe(
    shareReplay(1)
  )

  
  constructor(@Inject(masterAppConfig) private data: AppConfig, private http: HttpClient) {
    console.log(this.data.apiEndpoint);
  }


  toGetOneRoom(rooms: RoomsList){
    return this.http.get<RoomsList>(`/api/rooms/${rooms.id}`, {observe: 'response'})
    // withCredentials: true ensures that cookies are sent to the backend (even though they're send automatically)
    // return this.http.get<RoomsList>(`/api/rooms/${rooms.id}`, {observe: 'response', withCredentials: true})
  }

  toAddRoom(room: RoomsList) {
    return this.http.post<RoomsList>('/api/rooms', room);
    // return this.http.post<RoomsList>('/api/rooms', room, {headers: this.theHeader});
  }

  toEditRoom(room: RoomsList) {
    return this.http.patch<RoomsList[]>('/api/rooms', room);
  }

  toRegister(user: signUp){
    return this.http.post<signUp>('/api/auth/register', user, {observe: 'response'})
  }

  // toLogOut(token: HttpHeaders){
  //   return this.http.post('/api/auth/logout', null, {headers: token});
  // }

  toDeleteRoom(id: number) {
    return this.http.delete<RoomsList[]>(`/api/rooms/${id}`);
  }

  getPhotos() {
    const makeRequest = new HttpRequest('GET', `https://jsonplaceholder.typicode.com/photos`, { reportProgress: true });
    return this.http.request(makeRequest);
  }

  // getSingle(room: RoomsList){
  //   const type = this.http.patch<RoomsList[]>('/api/rooms', room);
  // }


}





