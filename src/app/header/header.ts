import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../services/auth';
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  constructor(private auth: AuthService, private router: Router){}

  isLogedIn(){
    return !!localStorage.getItem('key')
  }

  logout(){
    this.auth.logout()
    this.router.navigate(['/login'])
  }
}
