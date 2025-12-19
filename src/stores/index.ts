import { TetrisControlStore } from './TetrisControlStore';
import { HighScoreStore } from './HighScoreStore';
import { SettingsStore } from './SettingsStore';

class RootStore {
  tetriscontrolstoreStore: TetrisControlStore;
  highscorestoreStore: HighScoreStore;
  settingsstoreStore: SettingsStore;

  constructor() {
    this.tetriscontrolstoreStore = new TetrisControlStore();
    this.highscorestoreStore = new HighScoreStore();
    this.settingsstoreStore = new SettingsStore();
  }
}

// Singleton instance
export const rootStore = new RootStore();

// Individual store exports for convenience
export const tetriscontrolstoreStore = rootStore.tetriscontrolstoreStore;
export const highscorestoreStore = rootStore.highscorestoreStore;
export const settingsstoreStore = rootStore.settingsstoreStore;

// Export store classes for type inference
export { TetrisControlStore, HighScoreStore, SettingsStore };
