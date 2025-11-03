import { Routes } from '@angular/router';
import { CompanyComponent } from './company/company.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { LoginComponent } from './login/login.component';
import { forLoginPage, loginGuard } from './Guard/login.guard';
import { adderStatus } from './cabin/CabinGuard/cabin.guard';
import { SlidesMasterComponent } from './slides-master/slides-master.component';
import { VisualComponent } from './visual/visual.component';

export const routes: Routes = [

    {path: 'register', component: CompanyComponent, canActivate: [loginGuard]},

    {path: 'rooms', canActivate: [loginGuard],
       loadChildren: () => import('./cabin/cabin.routes').then((view) => view.cabinRoutes)
    },

    {path: 'booking', canActivate: [loginGuard],
        loadChildren: () => import('./booking/booking.routes').then((look) => look.bookingRoutes),
    },

    {path: 'rooms/add', canActivate: [adderStatus],
        loadChildren: () => import('./cabin/cabin.routes').then((look) => look.addRoutes)
    },
    
    {path: 'visual', component: VisualComponent},

    {path: 'carousel', component: SlidesMasterComponent},
    
    {path: 'login', component: LoginComponent, canActivate: [forLoginPage]},
    
    {path: '', redirectTo: '/login', pathMatch: 'full'},
    
    {path: 'comment',
        loadChildren: () => import('./Comment/comment.routes').then((look) => look.CommentRoutes)
    },

    {path: '**', component: NotfoundComponent} // Wildcard route



];
