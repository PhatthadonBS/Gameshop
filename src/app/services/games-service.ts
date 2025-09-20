import { Injectable } from '@angular/core';
import gamesData from "./../../assets/data/games.json"
import { BehaviorSubject } from 'rxjs';
import { Members } from './members';

export interface Games {
    id:      number;
    name:    string;
    image:   string;
    details: string;
}

@Injectable({
  providedIn: 'root'
})
export class GamesService {
  games: Games[] = gamesData
  public currentgameSubject = new BehaviorSubject<Games | null>(null);
  currentGame$ = this.currentgameSubject.asObservable();

  
  getGameByID(id: number): Games | undefined | null {
  const game = this.games.find(g => g.id === id);
  this.currentgameSubject.next(game || null);
  return game || null;
}

  getAllGame(){
    return this.games
  }

  reset(){
    this.currentgameSubject.next(null)
  }
}
