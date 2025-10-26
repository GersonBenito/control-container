import { Routes } from "@angular/router";

export const HOME_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('@feature/layout/layout').then(c => c.Layout),
        children: [
            {
                path: '',
                loadComponent: () => import('@feature/home/home').then(c => c.Home)
            }
        ]
    }
]