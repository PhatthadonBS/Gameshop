import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Games, GamesService } from '../../services/games-service';
import { Members, MemberService } from '../../services/members';
import { AuthService } from '../../services/auth';
import { MatFormField, MatInput, MatInputModule, MatLabel } from '@angular/material/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [MatFormField, ReactiveFormsModule, MatInput, MatInputModule, MatLabel, RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {
  gamesData: Games[] | undefined | null = undefined
  gamesData2 :Games | undefined | null = undefined
  userData: Members | undefined | null= undefined
  buyForm: FormGroup
  mName:string = ''
  gameID:string | null = ''
  constructor(private gameService:GamesService, private router: Router, private memberService: MemberService, private auth: AuthService,private fb: FormBuilder, private reac:ReactiveFormsModule, private activerout: ActivatedRoute) {
    this.buyForm = this.fb.group({
      id:['',[Validators.required]],
      money: ['',[Validators.required]]
    })
  }

  ngOnInit(): void {
  this.gameService.reset();
  this.loadingGame();
  this.activerout.paramMap.subscribe(params => {
    this.gameID = params.get('id');
    if (this.gameID) {
      this.gamesData2 = this.gameService.getGameByID(Number(this.gameID));
    }
  });
  this.gamesData = this.gameService.getAllGame();
  this.userData = this.memberService.getUserByEmail(localStorage.getItem('key'));
}


  loading(){
    this.auth.currentUser$.subscribe(u => {
      this.userData = u
      if(u){
        this.mName = u.fullname;
      } else {
        this. mName= '';
      }
    })

    

    const token = localStorage.getItem('key');
    if(token){
      const user = this.memberService.getUserByEmail(token);
      if(user){
        this.auth.currentUserSubject.next(user);
      }
    }
  }

  onSubmit(){
    const {id, money} = this.buyForm.value
    alert(
      "ทำรายการเติมเกม "+this.gamesData2?.name + "สำหรับผู้ใช้ ID " + id + " จำนวน " + money + " สำเร็จ"
    )
  }
  loadingGame(){
      this.gameService.currentGame$.subscribe(g => {
        this.gamesData2 = g
      })
    }
}
