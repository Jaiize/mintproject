import { Component, OnInit } from '@angular/core';
import { CommentService } from './comment.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { interComment } from './comment.interface';

@Component({
  selector: 'ask-comment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './comment.component.html',
  styleUrl: './comment.component.scss'
})

export class CommentComponent implements OnInit{

  
  jsonComment: interComment[] = []
  
  // forComment$ = this.comServ.getComments();

  // using resolveguard for faster data-loading or prefetch
  comments$ = this.activeRoute.data.pipe(
    map((pick) => pick['theComment'])
  )


  constructor(private comServ: CommentService, private activeRoute: ActivatedRoute){ }

  ngOnInit(): void {
    this.activeRoute.data.subscribe(
      (data) => {console.log(data['theComment'])}
    )

    // this.activeRoute.data.subscribe(
    //   (data) => { this.jsonComment = data['theComment']}
    // )
    
  }

}
