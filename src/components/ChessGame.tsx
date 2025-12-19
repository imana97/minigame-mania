import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { Chess, Square } from 'chess.js';

interface ChessGameProps {
  onScoreChange?: (score: number) => void;
  difficulty?: number;
}

const ChessGame = ({ onScoreChange, difficulty = 1 }: ChessGameProps) => {
  const { width, height } = useWindowDimensions();
  const boardSize = Math.min(width * 0.9, height * 0.6, 400);
  const squareSize = boardSize / 8;

  const [game] = useState(() => new Chess());
  const [board, setBoard] = useState(game.board());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState('Your turn (White)');

  const updateBoard = () => {
    setBoard(game.board());
    if (game.isGameOver()) {
      setGameOver(true);
      if (game.isCheckmate()) {
        const winner = game.turn() === 'w' ? 'Black' : 'White';
        setMessage(`Checkmate! ${winner} wins!`);
        if (winner === 'White') {
          onScoreChange?.(100);
        }
      } else if (game.isDraw()) {
        setMessage('Draw!');
        onScoreChange?.(50);
      }
    }
  };

  const makeAIMove = () => {
    const moves = game.moves();
    if (moves.length > 0) {
      const randomMove = moves[Math.floor(Math.random() * moves.length)];
      game.move(randomMove);
      updateBoard();
      setMessage(game.isCheck() ? 'Check! Your turn' : 'Your turn (White)');
    }
  };

  const handleSquarePress = (rowIndex: number, colIndex: number) => {
    if (gameOver) return;

    const file = String.fromCharCode(97 + colIndex);
    const rank = String(8 - rowIndex);
    const square = (file + rank) as Square;

    if (selectedSquare) {
      try {
        const move = game.move({
          from: selectedSquare,
          to: square,
          promotion: 'q'
        });

        if (move) {
          updateBoard();
          setSelectedSquare(null);
          if (!game.isGameOver()) {
            setTimeout(() => makeAIMove(), 500);
          }
        } else {
          setSelectedSquare(square);
        }
      } catch {
        setSelectedSquare(square);
      }
    } else {
      setSelectedSquare(square);
    }
  };

  const resetGame = () => {
    game.reset();
    setBoard(game.board());
    setSelectedSquare(null);
    setGameOver(false);
    setMessage('Your turn (White)');
  };

  const getPieceSymbol = (piece: any) => {
    if (!piece) return '';
    const symbols: any = {
      p: '♟', r: '♜', n: '♞', b: '♝', q: '♛', k: '♚',
      P: '♙', R: '♖', N: '♘', B: '♗', Q: '♕', K: '♔'
    };
    return symbols[piece.type.toLowerCase() + (piece.color === 'w' ? '' : '')] || 
           symbols[piece.type.toUpperCase()] || '';
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.message}>{message}</Text>
      <View style={[styles.board, { width: boardSize, height: boardSize }]}>
        {board.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((piece, colIndex) => {
              const isLight = (rowIndex + colIndex) % 2 === 0;
              const file = String.fromCharCode(97 + colIndex);
              const rank = String(8 - rowIndex);
              const square = (file + rank) as Square;
              const isSelected = selectedSquare === square;

              return (
                <TouchableOpacity
                  key={colIndex}
                  style={[
                    styles.square,
                    { width: squareSize, height: squareSize },
                    isLight ? styles.lightSquare : styles.darkSquare,
                    isSelected && styles.selectedSquare
                  ]}
                  onPress={() => handleSquarePress(rowIndex, colIndex)}
                >
                  <Text style={[styles.piece, { fontSize: squareSize * 0.7 }]}>
                    {getPieceSymbol(piece)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
      <Button mode="contained" onPress={resetGame} style={styles.button}>
        New Game
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  message: {
    marginBottom: 16,
    textAlign: 'center',
  },
  board: {
    borderWidth: 2,
    borderColor: '#333',
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightSquare: {
    backgroundColor: '#f0d9b5',
  },
  darkSquare: {
    backgroundColor: '#b58863',
  },
  selectedSquare: {
    backgroundColor: '#7fc97f',
  },
  piece: {
    fontWeight: 'bold',
  },
  button: {
    marginTop: 16,
  },
});

export default ChessGame;