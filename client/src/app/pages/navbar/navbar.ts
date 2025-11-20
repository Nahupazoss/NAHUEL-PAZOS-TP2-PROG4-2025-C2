import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  standalone: true, 
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})

export class Navbar 
{
  isLoggedIn = false;

  constructor(private authService: Auth,private router : Router,private toastSv : ToastrService) {}

  ngOnInit() 
  {
    this.authService.isLoggedIn$.subscribe((estado) => {
      this.isLoggedIn = estado;
    });
  }

  logout() 
  {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.toastSv.success('✅ Logout exitoso');
  }
}
