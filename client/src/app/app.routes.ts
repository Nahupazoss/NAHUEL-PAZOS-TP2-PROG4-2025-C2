import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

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
        loadComponent : () => import('./pages/miperfil/miperfil').then(m => m.Miperfil),
        canActivate : [authGuard]
    },
    {
        path : 'publicaciones',
        loadComponent : () => import('./pages/publicaciones/publicaciones').then(m => m.Publicaciones),
        canActivate : [authGuard]
    },
    {
        path : 'subir-publicacion',
        loadComponent : () => import('./pages/subir-publicacion/subir-publicacion').then(m => m.SubirPublicacion),
        canActivate : [authGuard]
    },
    {
        path: 'dashboard/usuarios',
        loadComponent: () => import('./pages/dashboard/usuarios/usuarios').then(m => m.Usuarios),
        canActivate: [adminGuard]
    },
    {
        path: 'dashboard/estadisticas',
        loadComponent: () => import('./pages/dashboard/estadisticas/estadisticas').then(m => m.Estadisticas),
        canActivate: [adminGuard]
    },
    {
        path: '',
        loadComponent: () => import('./pages/loading/loading').then(m => m.Loading)
    },
    
];
