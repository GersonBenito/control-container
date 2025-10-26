import { Routes } from "@angular/router";

export const FORM_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('@feature/forms/forms').then(c => c.Forms),
        children: [
            {
                path: 'start-request',
                loadComponent: () => import('@feature/forms/start-request/start-request').then(c => c.StartRequest)
            },
            {
                path: 'contact-information',
                loadComponent: () => import('@feature/forms/contact-information/contact-information').then(c => c.ContactInformation)
            },
            {
                path: 'personal-information',
                loadComponent: () => import('@feature/forms/personal-information/personal-information').then(c => c.PersonalInformation)
            }
        ]
    },
]