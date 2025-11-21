import { Injectable, Injector } from '@angular/core';
import { Auth } from './auth';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class TokenTimer {

  private warningShown = false;
  private interval: any;
  private auth!: Auth;

  constructor(private injector: Injector, private toast: ToastrService) 
  {
     setTimeout(() => {
      this.auth = this.injector.get(Auth);
    });
  }

  startMonitoringToken() {
    const token = localStorage.getItem('token');
    if (!token) return;

    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000;

    this.interval = setInterval(() => {
      const now = Date.now();
      const timeLeft = exp - now;

      const warningTime = 3 * 60 * 1000; // 3 minutos

      // 🟡 Mostrar aviso una sola vez
      if (timeLeft <= warningTime && !this.warningShown) {
        this.warningShown = true;
        this.showExpirationWarning();
      }

      // 🔴 Token expirado → cerrar sesión
      if (timeLeft <= 0) {
        clearInterval(this.interval);
        this.auth.logout();
        window.location.href = '/login';
      }

    }, 1000);
  }

  private showExpirationWarning() {
    const toastRef = this.toast.warning(
      'Tu sesión expira en 3 minutos.',
      '¿Deseas mantener la sesión?',
      {
        disableTimeOut: true,
        closeButton: true,
        tapToDismiss: false,
        positionClass: 'toast-center'
      }
    );

    // Agregar botón dentro del toast
    setTimeout(() => {
      const toastEl = document.querySelector('.toast-warning');
      if (!toastEl) return;

      const renewBtn = document.createElement('button');
      renewBtn.innerText = 'Renovar sesión';
      renewBtn.style.marginTop = '10px';
      renewBtn.style.padding = '5px 10px';
      renewBtn.style.background = '#28a745';
      renewBtn.style.color = 'white';
      renewBtn.style.border = 'none';
      renewBtn.style.borderRadius = '4px';
      renewBtn.style.cursor = 'pointer';

      renewBtn.onclick = () => {
        this.renewToken();
        toastEl.remove();
      };

      toastEl.appendChild(renewBtn);
    }, 200);
  }

  private renewToken() {
    fetch('http://localhost:3000/usuario/refresh', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          localStorage.setItem('token', data.token);

          this.toast.success('Sesión renovada correctamente 👍');
          this.warningShown = false;
          clearInterval(this.interval);
          this.startMonitoringToken();
        }
      })
      .catch(() => {
        this.toast.error('No se pudo renovar la sesión.');
      });
  }
}
