import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RoomsList } from '../../Roomie';
import { CabinServService } from '../Services/cabin-serv.service';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule, NgForm, } from '@angular/forms';

@Component({
  selector: 'ask-rooms-adder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rooms-adder.component.html',
  styleUrl: './rooms-adder.component.scss'
})
export class RoomsAdderComponent implements OnInit, AfterViewInit {

  roomNo!: RoomsList;

  absorb: RoomsList = {
    id: 0,
    roomNumber: '',
    roomType: '',
    amenities: '',
    photos: '',
    price: 0,
    checkinTime: new Date(),
    checkoutTime: new Date(),
    rating: 0
  }
  
  successMessage: string = '';

  constructor(private CabServ: CabinServService, private snack: MatSnackBar){
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    // const seen = document.getElementById('master')
    // if(seen){
    //   seen.v
    // }

  }
  
  submit(formInst: NgForm){
    this.CabServ.toAddRoom(this.absorb).subscribe((submit) => {
      // this.successMessage = 'Room successfully added!',
      // formInst.reset()
      this.snack.open('Room successfully added! ✔', 'Okay', {duration: 3000})
      formInst.resetForm({
        roomNumber: '',
        roomType: '',
        amenities: '',
        photos: '',
        price: 0,
        checkinTime: new Date(),
        checkoutTime: new Date(),
        rating: 0
      })

    })
  }

  editRoom(formInst: NgForm){
    this.CabServ.toEditRoom(this.absorb).subscribe(() => {
      this.snack.open('Room successfully Edited! ✔', 'Okay', {duration: 2500})
      formInst.resetForm({
        roomNumber: '',
        roomType: '',
        amenities: '',
        photos: '',
        price: 0,
        checkinTime: new Date(),
        checkoutTime: new Date(),
        rating: 0
      })
    })

  }

  // private header: any;
  getRoomBy(form: NgForm){
    this.CabServ.toGetOneRoom(this.absorb).subscribe(response => {
      this.roomNo = response.body!;
    })

    form.setValue(this.absorb)
    
    // setTimeout(() => {
    //   this.absorb.id = this.roomNo.id;
    //   this.absorb.roomNumber = this.roomNo.roomNumber;
    //   this.absorb.roomType = this.roomNo.roomType;
    //   this.absorb.amenities = this.roomNo.amenities;
    //   this.absorb.photos = this.roomNo.photos;
    //   this.absorb.price = this.roomNo.price;
    //   this.absorb.checkinTime = this.roomNo.checkinTime;
    //   this.absorb.checkoutTime = this.roomNo.checkoutTime;
    //   this.absorb.rating = this.roomNo.rating;
    //   this.snack.open('Data are available for edit! ✔', 'Okay', {duration: 2500})
    // }, 300);
  }




}

