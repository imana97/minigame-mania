import { makeAutoObservable } from 'mobx';

export class SettingsStore {
  soundEnabled: boolean = true;
  chessAILevel: number = 2; // 1=Easy, 2=Medium, 3=Hard
  tetrisSpeed: number = 500; // milliseconds per drop
  snakeSpeed: number = 200; // milliseconds per move

  constructor() {
    makeAutoObservable(this);
  }

  toggleSound(): void {
    this.soundEnabled = !this.soundEnabled;
  }

  setChessAILevel(level: number): void {
    this.chessAILevel = level;
  }

  setTetrisSpeed(speed: number): void {
    this.tetrisSpeed = speed;
  }

  setSnakeSpeed(speed: number): void {
    this.snakeSpeed = speed;
  }
}
