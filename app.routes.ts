import { Routes } from '@angular/router';
import { About } from './about/about';
import { Login } from './login/login';
import { ContactUs } from './contact-us/contact-us';
import { Home } from './home/home';

export const routes: Routes = [
    { path: 'about', component: About },
    { path: 'contact', component: ContactUs },
    { path: 'login', component: Login },
    {path:'home',component:Home}
];
