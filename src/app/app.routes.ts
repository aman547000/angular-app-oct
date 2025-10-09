import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Service } from './page/service/service';
import { Band } from './page/band/band';
import { Contact } from './page/contact/contact';
import { Merch } from './page/merch/merch';

export const routes: Routes = [

    {
        path:'Home',component:Home
    },
    {
        path: 'Service',component:Service
    },
    {
        path:'Band',component:Band
    },
    {
        path:'Contact',component:Contact
    },
    {
        path:'Merch',component:Merch
    }
];
