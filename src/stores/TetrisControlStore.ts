import { makeAutoObservable } from 'mobx';

export class TetrisControlStore {
  moveLeftSignal: number = 0;
  moveRightSignal: number = 0;
  moveDownSignal: number = 0;
  rotateSignal: number = 0;
  pauseSignal: number = 0;
  restartSignal: number = 0;
  
  score: number = 0;
  gameOver: boolean = false;
  paused: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  moveLeft(): void {
    this.moveLeftSignal++;
  }

  moveRight(): void {
    this.moveRightSignal++;
  }

  moveDown(): void {
    this.moveDownSignal++;
  }

  rotate(): void {
    this.rotateSignal++;
  }

  togglePause(): void {
    this.pauseSignal++;
  }

  restart(): void {
    this.restartSignal++;
    this.score = 0;
    this.gameOver = false;
    this.paused = false;
  }

  setScore(value: number): void {
    this.score = value;
  }

  setGameOver(value: boolean): void {
    this.gameOver = value;
  }

  setPaused(value: boolean): void {
    this.paused = value;
  }
}
