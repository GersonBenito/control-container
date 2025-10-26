import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('@feature/auth/layout/layout').then(m => m.Layout),
        children: [
            {
                path: 'login',
                loadComponent: () => import('@feature/auth/login/login').then(m => m.Login)
            },
            {
                path: 'register',
                loadComponent: () => import('@feature/auth/register/register').then(m => m.Register)
            }
        ]
    }
]