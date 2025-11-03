import { Routes } from "@angular/router";
import { BookingComponent } from "./booking.component";
import { bookingGuard } from "./Guard/booking.guard";

export const bookingRoutes: Routes = [
    {path: '', component: BookingComponent, canDeactivate: [bookingGuard]}
]