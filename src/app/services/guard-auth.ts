import { Injectable } from '@angular/core';
import { CanActivate, Router} from '@angular/router';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class GuardAuth implements CanActivate{
  constructor(private auth:AuthService, private router:Router){}

  canActivate(): boolean {
    if (this.auth.isLogin()) {
      console.log("success");
      
      return true;
    } else {
      this.router.navigate(['/login']); 
      console.log("fail");
      
      return false;
    }
  }
  
}