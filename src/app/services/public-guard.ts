import { Injectable } from '@angular/core';
import { CanActivate, Router} from '@angular/router';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class publicGuardAuth implements CanActivate{
  constructor(private auth:AuthService, private router:Router){}

  canActivate(): boolean {
    if (!this.auth.isLogin()) {
      console.log("success");
      
      return true;
    } else {
      this.router.navigate(['/home']); 
      console.log("fail");
      
      return false;
    }
  }
  
}