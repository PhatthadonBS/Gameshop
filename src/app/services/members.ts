import { Injectable } from '@angular/core';
import members from "./../../assets/data/member.json"


export interface Members {
    id:       string;
    email:    string;
    password: string;
    fullname: string;
    role:     string;
}


@Injectable({
  providedIn: 'root'
})
export class MemberService {
  memberData: Members[]   = members

  isRegister(email:string):boolean{
    return this.memberData.some(u => u.email == email)
  }

  getUserByEmail(email:string | null):Members|undefined | null {
    return this.memberData.find(user=>user.email == email)
  }

}
