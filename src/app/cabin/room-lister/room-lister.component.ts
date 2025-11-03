import { Component, EventEmitter, Input, OnInit, Output, OnChanges, SimpleChanges, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomsList } from '../../Roomie';
import { Router, RouterLink } from '@angular/router';
// import { log } from 'console';
import { ThefilterPipe } from '../Services/thefilter.pipe';


@Component({
  selector: 'ask-room-lister',
  standalone: true,
  imports: [CommonModule, RouterLink, ThefilterPipe],
  templateUrl: './room-lister.component.html',
  styleUrl: './room-lister.component.scss',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})

export class RoomListerComponent implements OnInit, OnChanges, OnDestroy {

  @Input() point: RoomsList[] = [];
  @Input() title: string = '';
  @Output() selector = new EventEmitter<RoomsList>()
  @Input() Price: number = 0;

  constructor(private route: Router){}

  
  ngOnChanges(changes: SimpleChanges): void {
  // console.log(changes)
  //  if(changes['title']){
  //   this.title = changes['title'].currentValue.toUpperCase();
  //  }
 }

  ngOnInit(): void {
    
  }


  selectButton(key: RoomsList){
    this.selector.emit(key);
  }

  bookRoom(){
    // this.route.navigateByUrl('/rooms/booking')
    // this.route.navigate(['/rooms', 'booking'])
  }

  ngOnDestroy(): void {
    console.log('OnDestroy is called!')
  }


  

}
