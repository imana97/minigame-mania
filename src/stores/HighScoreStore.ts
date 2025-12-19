import { makeAutoObservable, runInAction } from 'mobx';
import Parse from 'parse/react-native.js';

interface Score {
  id: string;
  game: string;
  score: number;
  date: Date;
}

export class HighScoreStore {
  scores: Score[] = [];
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  get chessScores(): Score[] {
    return this.scores.filter(s => s.game === 'chess').sort((a, b) => b.score - a.score).slice(0, 10);
  }

  get tetrisScores(): Score[] {
    return this.scores.filter(s => s.game === 'tetris').sort((a, b) => b.score - a.score).slice(0, 10);
  }

  get snakeScores(): Score[] {
    return this.scores.filter(s => s.game === 'snake').sort((a, b) => b.score - a.score).slice(0, 10);
  }

  async fetchScores(): Promise<void> {
    this.loading = true;
    try {
      const user = await Parse.User.currentAsync();
      if (!user) return;
      
      const query = new Parse.Query('Score');
      query.equalTo('user', user);
      query.descending('score');
      query.limit(100);
      const results = await query.find();
      
      runInAction(() => {
        this.scores = results.map(r => ({
          id: r.id,
          game: r.get('game'),
          score: r.get('score'),
          date: r.get('createdAt')
        }));
        this.loading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.loading = false;
      });
    }
  }

  async saveScore(game: string, score: number): Promise<void> {
    try {
      const user = await Parse.User.currentAsync();
      if (!user) return;
      
      const ScoreObj = Parse.Object.extend('Score');
      const obj = new ScoreObj();
      obj.set('user', user);
      obj.set('game', game);
      obj.set('score', score);
      await obj.save();
      await this.fetchScores();
    } catch (error) {
      console.error('Error saving score:', error);
    }
  }

  async resetScores(): Promise<void> {
    try {
      const user = await Parse.User.currentAsync();
      if (!user) return;
      
      const query = new Parse.Query('Score');
      query.equalTo('user', user);
      const results = await query.find();
      await Parse.Object.destroyAll(results);
      
      runInAction(() => {
        this.scores = [];
      });
    } catch (error) {
      console.error('Error resetting scores:', error);
    }
  }
}
