import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'ask-rooms-booking',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rooms-booking.component.html',
  styleUrl: './rooms-booking.component.scss'
})

export class RoomsBookingComponent implements OnInit {

  id: number = 0;

  // Stream type are observable<T> 
  // id_no$!: Observable<number>


  id_no$ = this.actvdRoute.paramMap.pipe(
    map((take) => take.get('id'))
  )

  // id_no$ = this.actvdRoute.snapshot.paramMap.get('id')

  
  constructor(private actvdRoute: ActivatedRoute){
    
  }
  
  ngOnInit(): void {
    // Not sure if this is best practice
    // this.id_no$ = this.actvdRoute.params.pipe(
    //   map((enquire) => enquire['id'])
    // )

    // this.actvdRoute.params.subscribe((par) => { 
      //  this.id = par['id']  
      // })
    
    // this.id = this.actvdRoute.snapshot.params['id'] // This method will not update your file if it gets updated 

      
  }

}
