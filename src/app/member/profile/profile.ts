import { Component, OnInit } from '@angular/core';
import { Members, MemberService } from '../../services/members';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit{
  member: Members | undefined | null = undefined
  uName:string = ''
  uEmail:string = '';
  uRole:string = ''


  constructor(private auth:AuthService, private userSer: MemberService, private router:Router){}

  ngOnInit(): void {
    this.loading()
  }

  loading(){
    this.auth.currentUser$.subscribe(u => {
      this.member = u
      if(u){
        this.uName = u.fullname;
        this.uEmail = u.email
        this.uRole = u.role
      } else {
        this.uName = '';
        this.uEmail = ''
        this.uRole = ''
      }
    })

    const token = localStorage.getItem('key');
    if(token){
      const user = this.userSer.getUserByEmail(token);
      if(user){
        this.auth.currentUserSubject.next(user);
      }
    }
  }
}
