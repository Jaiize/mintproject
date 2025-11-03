import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { interComment } from './comment.interface';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

  constructor(private http: HttpClient) { }

  getComments(){
    return this.http.get<interComment[]>('https://jsonplaceholder.typicode.com/comments')
  }


}
