import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent() {
            return import('./pages/welcome/welcome').then(m => m.Welcome);
        }
    },
    {
        path: 'education',
        pathMatch: 'full',
        loadComponent() {
            return import('./pages/education/education').then(m => m.Education);
        }
    },
    {
        path: 'experience',
        pathMatch: 'full',
        loadComponent() {
            return import('./pages/experience/experience').then(m => m.Experience);
        }
    }
];
