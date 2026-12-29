import { Routes } from '@angular/router';
import { List } from './pages/list/list';
import { Home } from './pages/home/home';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full'},
    { path: 'home', component: Home},
    { path: 'list', component: List }
];
