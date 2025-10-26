import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () => import('@feature/auth/auth.routes').then(m => m.AUTH_ROUTES),
    },
    {
        path: 'home',
        loadChildren: () => import('@feature/home/home.routes').then(m => m.HOME_ROUTES)
    },
    {
        path: 'customer-register',
        loadChildren: () => import('@feature/forms/forms.routes').then(m => m.FORM_ROUTES)
    }
];
