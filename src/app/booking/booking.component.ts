import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailValidator, FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule} from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CustomValidators } from './Validators/CustomValidators';
import { BookingService } from './booking.service';
import { exhaustMap, map, mergeMap, switchMap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { EmailvalidatorDirective } from '../emailvalidator/emailvalidator.directive';


@Component({
  selector: 'ask-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatDatepickerModule, MatNativeDateModule,
    MatButtonModule, MatExpansionModule, MatIconModule, MatCheckboxModule
  ],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})

export class BookingComponent implements OnInit{

  bookingForm!: FormGroup

  get theGuests(){
    // return this.bookingForm.controls['guestsList'] as FormArray
    return this.bookingForm.get('guestsList') as FormArray
  }

  constructor(private formBuild: FormBuilder, private bookserv: BookingService, private route: ActivatedRoute, private snack: MatSnackBar
  ){

  }
  ngOnInit(): void {
    
    // const roomId = this.route.paramMap.pipe(map((look) => look.get('id')))
    // const roomId = this.route.params.subscribe((take) => take['id'])
    // const roomId = this.route.snapshot.params['id']
    const roomId = this.route.snapshot.paramMap.get('id')

      
    this.bookingForm = this.formBuild.group({
      // roomId: [{value: roomId, disabled: true}, {validators: [Validators.required]}], // Not tested yet

      roomId: new FormControl({value: roomId, disabled: true,}, {validators: [Validators.required]}),
      guestEmail: ['', [Validators.required, Validators.email]],
      
      // checkinDate: new FormControl <Date | null> (null),
      // checkoutDate: new FormControl <Date | null> (null),

      checkinDate: ['', {validators: [Validators.required, CustomValidators.validateDate]}],
      checkoutDate: ['', {validators: [Validators.required, CustomValidators.validateDate]}],
      
      // No field yet
      bookingStatus: [''],

      bookingDate: [''],
      mobileNumber: [''],
      bookingAmount: [''],
      guestName: ['', {updateOn: 'change', validators: [Validators.required, Validators.minLength(5), CustomValidators.validateName,
      CustomValidators.valSpecialChar('*') ]}],

      address: this.formBuild.group({
      addressLine1: ['', { validators: [Validators.required] }],
      addressLine2: [''],
      city: ['', {validators: [Validators.required]}],
      state: ['', {validators: [Validators.required]}],
      country: [''],
      zipCode: [''],
      }),

      guestsList: this.formBuild.array([this.guestHost()]),

      // guestsList: this.formBuild.array([this.formBuild.group({
      //   _guestName: new FormControl('', {validators: [Validators.required]}),
      //   age: new FormControl('')
      // })]),

      tnc: new FormControl(false, {validators: [Validators.requiredTrue]}), 
      // updateOn: 'change'
      },
      {updateOn: 'change'}
    );

    this.bookingForm.valueChanges.pipe(
      mergeMap((data) => this.bookserv.bookRoom(data))
    ).subscribe((out) => { console.log(out) })
    // mergeMap // sends everything as soon as data are available
    // exhaustMap // sends info after it's assured or after the last input (We're using input as an example)
    // switchMap // sends the current and cancels the previous

  }


  /*detailPlacing(){
    // patchValue or setValue
    this.bookingForm.patchValue({
    roomId: '2',
    guestEmail: 'flexy@gmail.com',
    checkinDate: '',
    checkoutDate: '',
    bookingStatus: '',
    bookingAmount: '',
    bookingDate: '',
    mobileNumber: '',
    guestName: '',

    address:{
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
    },

    guestsList: [],
    
    tnc: false
    })
  }*/

  addBooking(){

    console.log(this.bookingForm.getRawValue());

    this.bookingForm.reset({
    roomId: '1',
    guestEmail: '',
    checkinDate: '',
    checkoutDate: '',
    bookingStatus: '',
    bookingAmount: '',
    bookingDate: '',
    mobileNumber: '',
    guestName: '',

    address:{
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
    },

    guestsList: [],
    
    tnc: false
  })

  }
  
  guestHost(){
    return this.formBuild.group({_guestName: new FormControl('', {validators: [Validators.required]}), age: new FormControl('')})
  }


  addGuest(){
    this.theGuests.push(this.guestHost());
  }

  passportAdder(){
    this.bookingForm.addControl('passport', new FormControl(''))
  }

  passportRemover(){
    if(this.bookingForm.get('passport')){
      this.bookingForm.removeControl('passport')
    }
    
  }

  guestRemover(index: number){
    this.theGuests.removeAt(index)

  }

  //Still in progress
  closeForm(){
    if(this.bookingForm.dirty){
      this.bookingForm.reset({
        roomId: '1',
        guestEmail: '',
        checkinDate: '',
        checkoutDate: '',
        bookingStatus: '',
        bookingAmount: '',
        bookingDate: '',
        mobileNumber: '',
        guestName: '',

        address: {
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        country: '',
        zipCode: '',
        },

        guestsList: [],
        
        tnc: false
      });
      this.snack.open('Now you can leave this page if you please', 'Okay', { duration: 3000 })

    }

  }





}



