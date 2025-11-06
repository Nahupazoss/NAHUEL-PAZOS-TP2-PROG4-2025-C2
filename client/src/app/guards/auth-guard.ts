import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const toastr = inject(ToastrService);

  const token = localStorage.getItem('token');

  if (!token) {
    toastr.warning('Iniciá sesión para continuar');
    router.navigate(['/login']);
    return false;
  }

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000;
    const now = Date.now();

    if (now > exp) {
      localStorage.removeItem('token');
      toastr.error('Tu sesión ha expirado, iniciá sesión nuevamente');
      router.navigate(['/login']);
      return false;
    }
  } catch {
    localStorage.removeItem('token');
    router.navigate(['/login']);
    return false;
  }

  return true;
};
