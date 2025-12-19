import HomeHubScreen from '../screens/HomeHubScreen';
import ChessGameScreen from '../screens/ChessGameScreen';
import TetrisGameScreen from '../screens/TetrisGameScreen';
import SnakeGameScreen from '../screens/SnakeGameScreen';
import HighScoresScreen from '../screens/HighScoresScreen';
import SettingsScreen from '../screens/SettingsScreen';

export interface ScreenConfig {
  name: string;
  component: React.ComponentType<any>;
  route: string;
}

export const screens: ScreenConfig[] = [
  { 
    name: 'HomeHub', 
    component: HomeHubScreen, 
    route: '/' 
  },
  { 
    name: 'ChessGame', 
    component: ChessGameScreen, 
    route: '/chess' 
  },
  { 
    name: 'TetrisGame', 
    component: TetrisGameScreen, 
    route: '/tetris' 
  },
  { 
    name: 'SnakeGame', 
    component: SnakeGameScreen, 
    route: '/snake' 
  },
  { 
    name: 'HighScores', 
    component: HighScoresScreen, 
    route: '/scores' 
  },
  { 
    name: 'Settings', 
    component: SettingsScreen, 
    route: '/settings' 
  }
];
