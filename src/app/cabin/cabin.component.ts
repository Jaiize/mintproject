import { Component, OnInit, ViewChild, ViewChildren, QueryList, AfterContentInit, AfterContentChecked, SkipSelf, OnDestroy, Input, inject, ViewContainerRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TheRooms, RoomsList } from '../Roomie';
import { RoomListerComponent } from './room-lister/room-lister.component';
import { HeaderComponent } from '../header/header.component';
import { CabinServService } from './Services/cabin-serv.service';
import { Observable, Subject, Subscription, catchError, first, map, of, throwError } from 'rxjs';
import { Router, RouterOutlet } from '@angular/router';
import { HttpEventType, HttpHeaders } from '@angular/common/http';
import { ConfigService } from '../Services/config.service';
import { FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { ThefilterPipe } from './Services/thefilter.pipe';
// import { info } from 'console';
import { LoginService } from '../login/login.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LocalStorageService } from '../login/local-storage.service';
import { GlobalSessionStorage } from '../session.stotage';



@Component({
    selector: 'ask-cabin',
    standalone: true,
    templateUrl: './cabin.component.html',
    styleUrl: './cabin.component.scss',
    imports: [CommonModule, RoomListerComponent, HeaderComponent, RouterOutlet, ReactiveFormsModule, ThefilterPipe]
})


export class CabinComponent implements OnInit, AfterContentInit, AfterContentChecked, OnDestroy {

  hideAvailRooms = true;
  hideTable = false;

  pickRoom!: RoomsList;

  @Input() theTitle = 'Room List'; // Has an @Input() decorator so other components can change or modify it in the component tag
  // theTitle = 'Room List';
    
  Space: TheRooms = {
    availableRooms: 87,
    totalNumberOfRooms: 102,
    bookedRooms: 15,
  }

  theList: RoomsList[] = [];

  // priceFilter = new FormControl<number>(0);
  // priceFilter = new FormControl<number | null>(null);
  priceFilter = new FormControl();

  

  // Manual unsubscribe method
  subscription!: Subscription

  // error$: Subject<string> = new Subject<string>()
  error$ = new Subject<string>()
  getError$ = this.error$.asObservable();

  noSubscription$ = this.cabinServ.getRooms$.pipe(
    catchError((err) => {
      // console.log(err);
      this.error$.next(err.message)
      // return throwError(() => err);
      return ([]);
    })
  )

  roomCount$ = this.cabinServ.getRooms$.pipe(
    map((counter) => counter.length)
  )

  totalbyte = 0;


  stream = new Observable((observer) => {
    observer.next('Display1'),
    observer.next('Display2'),
    observer.next('Display3'),
    observer.complete()
    // observer.error('error');
  })
  


  @ViewChild(HeaderComponent, {static: true}) headerCom!: HeaderComponent;
  
  // @ViewChildren(HeaderComponent) headerChildren!: QueryList<HeaderComponent>;
  
  // Use @SkipSelf() if you want to skip check or scan

  constructor(@SkipSelf() private cabinServ: CabinServService, private test: ConfigService, private logging: LoginService, private route: Router, 
  private localStore: LocalStorageService, private snack: MatSnackBar, private sessStore: GlobalSessionStorage
  ){}


  ngOnInit(): void {

    // this.cabinServ.getPhotos().subscribe((dispy) => {
    //   console.log(dispy)
    // })

    // this.cabinServ.getPhotos().subscribe((activity) => {
    //   switch(activity.type){
    //     case HttpEventType.Sent:
    //       console.log('Request Received')
    //       break;
    //     case HttpEventType.ResponseHeader:
    //       console.log('Download progress event was received');
    //       break;
    //     case HttpEventType.DownloadProgress:
    //       this.totalbyte += activity.loaded
    //       break;
    //     case HttpEventType.Response:
    //       console.log(activity.body)
    //       break;
    //   }
    // })


    /*this.stream.subscribe((data) => console.log(data))

    this.stream.subscribe({
      next(value) {console.log(value)},
      complete() {console.log('Completed')},
      // error(err) {console.log(err)},
    })*/

    /*this.stream.subscribe({
      next: (value) => {console.log(value)},
      complete: () => {console.log('Complete')},
      // error: (err) => {console.log(err)}
    })*/
    

    // this.subscription = this.cabinServ.getRooms().subscribe((roomPicker) => {
    this.cabinServ.getRooms$.subscribe((roomPicker) => {
      this.theList = roomPicker
    })
  
    // this.headerCom.hotelName = 'Fortune Hotel';
    // this.headerChildren.last.hotelName = 'Hilton Hotel';

    // An rxjx operator
    // of(1, 4, 8).pipe(
    //   // first(), prints the list or numbers
    //   // map((solve) => solve * solve),
    //   // map((work) => work + 2)
    // ).subscribe(
    //   (look) => {console.info(`Value...: ${look}`)}
    // )


  }
  
  ngAfterContentInit(): void {
  } 
  
  ngAfterContentChecked(): void{   
  } 


  toggle(){
    this.hideAvailRooms = !this.hideAvailRooms;
    this.hideTable = !this.hideTable;
  }

  selectInButton(key: RoomsList){
    this.pickRoom = key
  }

  editRoom(){
    const moreEditRooms: RoomsList = {
      roomNumber: '3', // It's a string-type at the backend
      // roomNumber: 44, 
      roomType: 'Standard Room',
      amenities: 'Air-Conditioner, TV, Bathroom',
      photos: 'https://image.unsplash.com/5681325',
      price: 480,
      checkinTime: new Date('11-Nov-2023'),
      checkoutTime: new Date('26-Nov-2023'),
      rating: 3.0
    }

    this.cabinServ.toEditRoom(moreEditRooms).subscribe((editMe) => {
      this.theList = editMe
    })

  }
  
  deleteRoom(){
    this.cabinServ.toDeleteRoom(0).subscribe((del) => {
      this.theList = del
    })
  }
  
  ngOnDestroy(): void {
    if(this.subscription){
      this.subscription.unsubscribe();
    }
  }

  // logOutBut(){
  //   const token = this.localStore.get('Authentication')
  //   const head = new HttpHeaders({'Authentication': token!})
  //   this.cabinServ.toLogOut(head).subscribe((response) => {
  //     this.snack.open('Logged out Successfully!', 'Okay', {duration: 2500})
  //     //this.localStore.clear();
  //   })
  // }

  logOut(){
    
    // if(window.confirm(`You're about to log out, are you sure?`)){
    if(window.confirm('You\'re about to log out, are you sure?')){
      this.logging.isLoggedIn = false;
      this.logging.isAdmin = false;
      this.route.navigate(['/login']);
      this.snack.open("Come back soon! ✌", "Okay", {duration: 2000})

      this.localStore.clear();
      this.sessStore.clear();

      // window.open('/login', 'Log out successfully!') // This will duplicate (another tab) the browser to another instance of login page and freezes the original page but logged out 
    }
      return null
      // return true
      // return false
      // or empty to cancel

  }
  
  
}
