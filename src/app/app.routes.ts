import { Routes } from '@angular/router';
import { Livres } from './livres/livres';
import { UserProfile } from './user-profile/user-profile';
import { canActivateAuthRole } from './guards/auth-role.guard';
import { Forbidden } from './forbidden/forbidden';


export const routes: Routes = [
    {path: "livres", component : Livres, canActivate: [canActivateAuthRole], data: { role: 'ADMIN' } },
    {path: "", redirectTo: "livres", pathMatch: "full"},
    { path: 'profile', component: UserProfile},
    { path: 'forbidden', component: Forbidden }
   

];
