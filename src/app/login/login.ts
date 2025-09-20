import { Component } from '@angular/core';
import { MatFormField, MatInput, MatInputModule, MatLabel } from '@angular/material/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';
import { MemberService } from '../services/members';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-login',
  imports: [MatInputModule, MatInput, MatLabel, MatFormField, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
    loginForm: FormGroup;
    loginError: string = ''

  constructor(private loginFB: FormBuilder, private auth:AuthService, private router:Router, private user:MemberService){
    this.loginForm = this.loginFB.group({
      email:['',[Validators.required, Validators.email]],
      password: ['',[Validators.required]]
    })
  }

  onSubmit(){
    if(this.loginForm.invalid){
      this.loginError = "Something Worng!!!";
      return;
    } 

    const {email, password} = this.loginForm.value
    const success = this.auth.login(email, password)
    
    if(success){
      this.router.navigate(['/home'])
    }
  }
}
