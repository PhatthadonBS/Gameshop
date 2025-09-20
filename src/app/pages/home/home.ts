import { Component, OnInit } from '@angular/core';
import { Games, GamesService } from '../../services/games-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{
  gamesData: Games[] | undefined = []

  constructor(private gameService:GamesService, private router: Router) {}

  ngOnInit(): void {
    this.gamesData = this.gameService.getAllGame()
  }

  
  
}
