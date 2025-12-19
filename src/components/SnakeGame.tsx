import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';

interface SnakeGameProps {
  speed?: number;
  onScoreChange?: (score: number) => void;
  onGameOver?: (score: number) => void;
}

const GRID_SIZE = 20;
const CELL_SIZE = (Dimensions.get('window').width - 64) / GRID_SIZE;

type Position = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const SnakeGame = ({ speed = 200, onScoreChange, onGameOver }: SnakeGameProps) => {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  function randomFood(): Position {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
  }

  function moveSnake(): void {
    const head = snake[0];
    let newHead: Position;

    switch (nextDirection) {
      case 'UP': newHead = { x: head.x, y: head.y - 1 }; break;
      case 'DOWN': newHead = { x: head.x, y: head.y + 1 }; break;
      case 'LEFT': newHead = { x: head.x - 1, y: head.y }; break;
      case 'RIGHT': newHead = { x: head.x + 1, y: head.y }; break;
    }

    // Check wall collision
    if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
      endGame();
      return;
    }

    // Check self collision
    if (snake.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
      endGame();
      return;
    }

    const newSnake = [newHead, ...snake];

    // Check food collision
    if (newHead.x === food.x && newHead.y === food.y) {
      const newScore = score + 10;
      setScore(newScore);
      onScoreChange?.(newScore);
      setFood(randomFood());
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
    setDirection(nextDirection);
  }

  function endGame(): void {
    setGameOver(true);
    setRunning(false);
    onGameOver?.(score);
  }

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(moveSnake, speed);
    return () => clearInterval(timer);
  }, [running, snake, direction, nextDirection, food]);

  function startGame(): void {
    setSnake([{ x: 10, y: 10 }]);
    setFood(randomFood());
    setDirection('RIGHT');
    setNextDirection('RIGHT');
    setScore(0);
    setRunning(true);
    setGameOver(false);
  }

  function changeDirection(newDir: Direction): void {
    if (!running) return;
    if (newDir === 'UP' && direction !== 'DOWN') setNextDirection(newDir);
    if (newDir === 'DOWN' && direction !== 'UP') setNextDirection(newDir);
    if (newDir === 'LEFT' && direction !== 'RIGHT') setNextDirection(newDir);
    if (newDir === 'RIGHT' && direction !== 'LEFT') setNextDirection(newDir);
  }

  function renderGrid() {
    const grid = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      const row = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        const isSnake = snake.some(seg => seg.x === x && seg.y === y);
        const isHead = snake[0]?.x === x && snake[0]?.y === y;
        const isFood = food.x === x && food.y === y;
        
        row.push(
          <View
            key={`${x}-${y}`}
            style={[
              styles.cell,
              { width: CELL_SIZE, height: CELL_SIZE },
              isSnake && (isHead ? styles.snakeHead : styles.snake),
              isFood && styles.food
            ]}
          />
        );
      }
      grid.push(<View key={y} style={styles.row}>{row}</View>);
    }
    return grid;
  }

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Score: {score}</Text>
      <View style={styles.board}>{renderGrid()}</View>
      <View style={styles.controls}>
        {!running ? (
          <Button mode="contained" onPress={startGame}>
            {gameOver ? 'Play Again' : 'Start Game'}
          </Button>
        ) : (
          <>
            <View style={styles.dpad}>
              <IconButton icon="chevron-up" mode="contained" onPress={() => changeDirection('UP')} />
            </View>
            <View style={styles.dpadRow}>
              <IconButton icon="chevron-left" mode="contained" onPress={() => changeDirection('LEFT')} />
              <View style={{ width: 48 }} />
              <IconButton icon="chevron-right" mode="contained" onPress={() => changeDirection('RIGHT')} />
            </View>
            <View style={styles.dpad}>
              <IconButton icon="chevron-down" mode="contained" onPress={() => changeDirection('DOWN')} />
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 16 },
  board: { marginVertical: 20, borderWidth: 2, borderColor: '#2c3e50', backgroundColor: '#34495e' },
  row: { flexDirection: 'row' },
  cell: { backgroundColor: '#34495e', borderWidth: 0.5, borderColor: '#2c3e50' },
  snake: { backgroundColor: '#2ecc71' },
  snakeHead: { backgroundColor: '#27ae60' },
  food: { backgroundColor: '#e74c3c', borderRadius: 999 },
  controls: { marginTop: 20, alignItems: 'center' },
  dpad: { alignItems: 'center' },
  dpadRow: { flexDirection: 'row', alignItems: 'center', gap: 10 }
});

export default SnakeGame;
