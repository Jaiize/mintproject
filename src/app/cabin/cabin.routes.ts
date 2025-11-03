import { Routes } from "@angular/router";
import { CabinComponent } from "./cabin.component";
import { RoomsAdderComponent } from "./rooms-adder/rooms-adder.component";
import { cabinGuard } from "./CabinGuard/cabin.guard";
import { BookingComponent } from "../booking/booking.component";
import { bookingGuard } from "../booking/Guard/booking.guard";
// import { RoomsBookingComponent } from "./rooms-booking/rooms-booking.component";



export const cabinRoutes: Routes = [ 
    {path: '', component: CabinComponent, canActivateChild: [cabinGuard], children: [
        {path: 'booking/:id', component: BookingComponent, canDeactivate: [bookingGuard]},
        // {path: ':id', component: RoomsBookingComponent}, 
    ]},
]

export const addRoutes: Routes = [
    {path: '', component: RoomsAdderComponent},
    
]