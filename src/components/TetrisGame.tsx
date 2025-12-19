import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet } from 'react-native';

interface TetrisGameProps {
  leftSignal?: number;
  rightSignal?: number;
  downSignal?: number;
  rotateSignal?: number;
  pauseSignal?: number;
  restartSignal?: number;
  onScoreChange?: (score: number) => void;
  onGameOverChange?: (gameOver: boolean) => void;
  onPausedChange?: (paused: boolean) => void;
}

const COLS = 10;
const ROWS = 20;
const CELL_SIZE = 15;

const SHAPES = [
  [[1,1,1,1]], // I
  [[1,1],[1,1]], // O
  [[0,1,0],[1,1,1]], // T
  [[1,0,0],[1,1,1]], // L
  [[0,0,1],[1,1,1]], // J
  [[0,1,1],[1,1,0]], // S
  [[1,1,0],[0,1,1]]  // Z
];

const COLORS = ['#00f0f0', '#f0f000', '#a000f0', '#f0a000', '#0000f0', '#00f000', '#f00000'];

const createEmptyGrid = () => Array.from({ length: ROWS }, () => Array(COLS).fill(0));

const TetrisGame = ({ 
  leftSignal = 0, 
  rightSignal = 0, 
  downSignal = 0, 
  rotateSignal = 0,
  pauseSignal = 0,
  restartSignal = 0,
  onScoreChange, 
  onGameOverChange,
  onPausedChange
}: TetrisGameProps) => {
  const [grid, setGrid] = useState<number[][]>(createEmptyGrid());
  const [piece, setPiece] = useState({ shape: SHAPES[0], x: 3, y: 0, color: 0 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const spawnPiece = () => {
    const randomIndex = Math.floor(Math.random() * SHAPES.length);
    setPiece({ shape: SHAPES[randomIndex], x: 3, y: 0, color: randomIndex });
  };

  const checkCollision = (shape: number[][], x: number, y: number, testGrid: number[][]) => {
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          const newX = x + col;
          const newY = y + row;
          if (newX < 0 || newX >= COLS || newY >= ROWS) return true;
          if (newY >= 0 && testGrid[newY][newX]) return true;
        }
      }
    }
    return false;
  };

  const mergePiece = () => {
    const newGrid = grid.map(row => [...row]);
    piece.shape.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell) {
          const y = piece.y + r;
          const x = piece.x + c;
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
            newGrid[y][x] = piece.color + 1;
          }
        }
      });
    });
    return newGrid;
  };

  const clearLines = (gridToCheck: number[][]) => {
    let linesCleared = 0;
    const newGrid = gridToCheck.filter(row => {
      if (row.every(cell => cell !== 0)) {
        linesCleared++;
        return false;
      }
      return true;
    });
    while (newGrid.length < ROWS) {
      newGrid.unshift(Array(COLS).fill(0));
    }
    return { newGrid, linesCleared };
  };

  const moveDown = () => {
    if (gameOver || paused) return;
    
    if (!checkCollision(piece.shape, piece.x, piece.y + 1, grid)) {
      setPiece(prev => ({ ...prev, y: prev.y + 1 }));
    } else {
      const merged = mergePiece();
      const { newGrid, linesCleared } = clearLines(merged);
      setGrid(newGrid);
      
      if (linesCleared > 0) {
        const newScore = score + linesCleared * 100;
        setScore(newScore);
        onScoreChange?.(newScore);
      }

      const newPiece = { 
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)], 
        x: 3, 
        y: 0, 
        color: Math.floor(Math.random() * SHAPES.length) 
      };
      
      if (checkCollision(newPiece.shape, newPiece.x, newPiece.y, newGrid)) {
        setGameOver(true);
        onGameOverChange?.(true);
        if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      } else {
        setPiece(newPiece);
      }
    }
  };

  useEffect(() => {
    if (gameOver || paused) return;
    gameLoopRef.current = setInterval(moveDown, 500);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [piece, grid, gameOver, paused]);

  useEffect(() => {
    if (leftSignal > 0 && !gameOver && !paused) {
      if (!checkCollision(piece.shape, piece.x - 1, piece.y, grid)) {
        setPiece(prev => ({ ...prev, x: prev.x - 1 }));
      }
    }
  }, [leftSignal]);

  useEffect(() => {
    if (rightSignal > 0 && !gameOver && !paused) {
      if (!checkCollision(piece.shape, piece.x + 1, piece.y, grid)) {
        setPiece(prev => ({ ...prev, x: prev.x + 1 }));
      }
    }
  }, [rightSignal]);

  useEffect(() => {
    if (downSignal > 0 && !gameOver && !paused) {
      moveDown();
    }
  }, [downSignal]);

  useEffect(() => {
    if (rotateSignal > 0 && !gameOver && !paused) {
      const rotated = piece.shape[0].map((_, i) => 
        piece.shape.map(row => row[i]).reverse()
      );
      if (!checkCollision(rotated, piece.x, piece.y, grid)) {
        setPiece(prev => ({ ...prev, shape: rotated }));
      }
    }
  }, [rotateSignal]);

  useEffect(() => {
    if (pauseSignal > 0) {
      const newPaused = !paused;
      setPaused(newPaused);
      onPausedChange?.(newPaused);
    }
  }, [pauseSignal]);

  useEffect(() => {
    if (restartSignal > 0) {
      setGrid(createEmptyGrid());
      spawnPiece();
      setScore(0);
      setGameOver(false);
      setPaused(false);
      onScoreChange?.(0);
      onGameOverChange?.(false);
      onPausedChange?.(false);
    }
  }, [restartSignal]);

  // Safety check - don't render if grid is not ready
  if (!grid || grid.length === 0) {
    return <View style={styles.container} />;
  }

  const renderGrid = () => {
    return grid.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((cell, colIndex) => {
          let cellColor = '#2c3e50';
          
          // Check if current piece occupies this cell
          const isPiece = piece.shape.some((pRow, pR) =>
            pRow.some((pCell, pC) => {
              if (!pCell) return false;
              const pieceY = piece.y + pR;
              const pieceX = piece.x + pC;
              return pieceY === rowIndex && pieceX === colIndex;
            })
          );

          if (isPiece) {
            cellColor = COLORS[piece.color];
          } else if (cell > 0) {
            cellColor = COLORS[cell - 1];
          }

          return (
            <View 
              key={colIndex} 
              style={[styles.cell, { backgroundColor: cellColor }]} 
            />
          );
        })}
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      {renderGrid()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#34495e',
    padding: 2,
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderWidth: 0.5,
    borderColor: '#1a252f',
  },
});

export default TetrisGame;