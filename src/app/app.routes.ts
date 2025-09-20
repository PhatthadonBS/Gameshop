import { Routes } from '@angular/router';
import { Login } from './login/login';
import { NotFound404 } from './not-found404/not-found404';
import { Home } from './pages/home/home';
import { List } from './member/list/list';
import { Profile } from './member/profile/profile';
import { GuardAuth } from './services/guard-auth';
import { publicGuardAuth } from './services/public-guard';

export const routes: Routes = [
    {path:'login', component: Login, canActivate:[publicGuardAuth]},
    {path:'home', component: Home},
    {path:'member', children:[
        {path:'list', component: List},
        {path:'list/:id', component: List},
        {path:'profile', component: Profile},
    ],
    canActivate: [GuardAuth]
    },
    {path:'**', component: NotFound404}

];
