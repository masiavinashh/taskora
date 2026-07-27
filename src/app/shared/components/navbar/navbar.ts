import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  private router = inject(Router);

  isProfileMenuOpen = false;


  toggleProfileMenu(): void {

    this.isProfileMenuOpen =
      !this.isProfileMenuOpen;

  }


  closeProfileMenu(): void {

    this.isProfileMenuOpen = false;

  }


  logout(): void {

    this.isProfileMenuOpen = false;

    // Temporary logout navigation.
    // This will be replaced with AuthService
    // when authentication is added.

    this.router.navigate([
      '/dashboard'
    ]);

  }

}