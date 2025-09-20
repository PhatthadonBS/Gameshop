import { Injectable } from '@angular/core';
import { Members, MemberService } from './members';
import {Games, GamesService} from "./games-service"
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
    public currentUserSubject = new BehaviorSubject<Members | null>(null);
    currentUser$ = this.currentUserSubject.asObservable();

    

    user: Members | undefined | null = undefined ;
    game: Games | undefined | null = undefined
    constructor(private memberService: MemberService, private gameService: GamesService){}

    isLogin():boolean{
    return !!localStorage.getItem('key');
  }
  
  login(email: string, password: string): boolean {
    if(this.memberService.isRegister(email)){
      this.user = this.memberService.getUserByEmail(email)
      if(email == this.user?.email && password == this.user?.password) {
          this.currentUserSubject.next(this.user)
          localStorage.setItem('key', email); 
          return true;
      }
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('key');
    this.currentUserSubject.next(null);
  }
}
