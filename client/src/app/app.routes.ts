import { Routes } from '@angular/router';

export const routes: Routes = 
[
    {
        path : 'registro',
        loadComponent : () => import('./pages/registro/registro').then(m => m.Registro)
    },
    {
        path : 'login',
        loadComponent : () => import('./pages/login/login').then(m => m.Login)
    },
    {
        path : 'miperfil',
        loadComponent : () => import('./pages/miperfil/miperfil').then(m => m.Miperfil)
    },
    {
        path : 'publicaciones',
        loadComponent : () => import('./pages/publicaciones/publicaciones').then(m => m.Publicaciones)
    },
    
    
];
