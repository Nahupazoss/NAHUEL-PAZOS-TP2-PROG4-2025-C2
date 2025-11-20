import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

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
        loadComponent : () => import('./pages/miperfil/miperfil').then(m => m.Miperfil),canActivate : [authGuard]
    },
    {
        path : 'publicaciones',
        loadComponent : () => import('./pages/publicaciones/publicaciones').then(m => m.Publicaciones),canActivate : [authGuard]
    },
    {
        path : 'subir-publicacion',
        loadComponent : () => import('./pages/subir-publicacion/subir-publicacion').then(m => m.SubirPublicacion),canActivate : [authGuard]
    },
    
];
