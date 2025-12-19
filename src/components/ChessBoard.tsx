import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Text, Button, Surface } from 'react-native-paper';

interface ChessBoardProps {
  aiLevel?: number;
  onGameEnd?: (winner: string, moves: number) => void;
}

type Piece = { type: string; color: 'white' | 'black' } | null;
type Board = Piece[][];

const PIECES = { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙', k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

const ChessBoard = ({ aiLevel = 2, onGameEnd }: ChessBoardProps) => {
  const [board, setBoard] = useState<Board>(initBoard());
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [turn, setTurn] = useState<'white' | 'black'>('white');
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string>('');

  function initBoard(): Board {
    const b: Board = Array(8).fill(null).map(() => Array(8).fill(null));
    // Pawns
    for (let i = 0; i < 8; i++) {
      b[1][i] = { type: 'P', color: 'black' };
      b[6][i] = { type: 'P', color: 'white' };
    }
    // Rooks
    b[0][0] = b[0][7] = { type: 'R', color: 'black' };
    b[7][0] = b[7][7] = { type: 'R', color: 'white' };
    // Knights
    b[0][1] = b[0][6] = { type: 'N', color: 'black' };
    b[7][1] = b[7][6] = { type: 'N', color: 'white' };
    // Bishops
    b[0][2] = b[0][5] = { type: 'B', color: 'black' };
    b[7][2] = b[7][5] = { type: 'B', color: 'white' };
    // Queens and Kings
    b[0][3] = { type: 'Q', color: 'black' };
    b[0][4] = { type: 'K', color: 'black' };
    b[7][3] = { type: 'Q', color: 'white' };
    b[7][4] = { type: 'K', color: 'white' };
    return b;
  }

  function isValidMove(from: [number, number], to: [number, number]): boolean {
    const [fr, fc] = from;
    const [tr, tc] = to;
    const piece = board[fr][fc];
    if (!piece || piece.color !== turn) return false;
    if (board[tr][tc]?.color === turn) return false;

    const dr = tr - fr;
    const dc = tc - fc;
    
    if (piece.type === 'P') {
      const dir = piece.color === 'white' ? -1 : 1;
      if (dc === 0 && !board[tr][tc]) {
        if (dr === dir) return true;
        if ((fr === 6 && piece.color === 'white') || (fr === 1 && piece.color === 'black')) {
          if (dr === 2 * dir && !board[fr + dir][fc]) return true;
        }
      }
      if (Math.abs(dc) === 1 && dr === dir && board[tr][tc]?.color !== piece.color && board[tr][tc]) return true;
    }
    if (piece.type === 'R') {
      if (dr === 0 || dc === 0) {
        const steps = Math.max(Math.abs(dr), Math.abs(dc));
        const rowStep = dr === 0 ? 0 : dr / steps;
        const colStep = dc === 0 ? 0 : dc / steps;
        for (let i = 1; i < steps; i++) {
          if (board[fr + i * rowStep][fc + i * colStep]) return false;
        }
        return true;
      }
    }
    if (piece.type === 'N') {
      if ((Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2)) return true;
    }
    if (piece.type === 'B') {
      if (Math.abs(dr) === Math.abs(dc)) {
        const steps = Math.abs(dr);
        const rowStep = dr / steps;
        const colStep = dc / steps;
        for (let i = 1; i < steps; i++) {
          if (board[fr + i * rowStep][fc + i * colStep]) return false;
        }
        return true;
      }
    }
    if (piece.type === 'Q') {
      if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) {
        const steps = Math.max(Math.abs(dr), Math.abs(dc));
        const rowStep = dr === 0 ? 0 : dr / steps;
        const colStep = dc === 0 ? 0 : dc / steps;
        for (let i = 1; i < steps; i++) {
          if (board[fr + i * rowStep][fc + i * colStep]) return false;
        }
        return true;
      }
    }
    if (piece.type === 'K') {
      if (Math.abs(dr) <= 1 && Math.abs(dc) <= 1) return true;
    }
    return false;
  }

  function makeMove(from: [number, number], to: [number, number]): void {
    const newBoard = board.map(row => [...row]);
    const captured = newBoard[to[0]][to[1]];
    newBoard[to[0]][to[1]] = newBoard[from[0]][from[1]];
    newBoard[from[0]][from[1]] = null;
    
    setBoard(newBoard);
    setSelected(null);
    setMoves(m => m + 1);
    
    if (captured?.type === 'K') {
      setGameOver(true);
      setWinner(turn);
      onGameEnd?.(turn, moves + 1);
    } else {
      setTurn(turn === 'white' ? 'black' : 'white');
    }
  }

  function makeAIMove(): void {
    const possibleMoves: Array<[[number, number], [number, number]]> = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c]?.color === 'black') {
          for (let tr = 0; tr < 8; tr++) {
            for (let tc = 0; tc < 8; tc++) {
              if (isValidMove([r, c], [tr, tc])) {
                possibleMoves.push([[r, c], [tr, tc]]);
              }
            }
          }
        }
      }
    }
    
    if (possibleMoves.length > 0) {
      const move = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
      makeMove(move[0], move[1]);
    }
  }

  useEffect(() => {
    if (turn === 'black' && !gameOver) {
      const timer = setTimeout(() => makeAIMove(), 500);
      return () => clearTimeout(timer);
    }
  }, [turn, gameOver]);

  function handlePress(row: number, col: number): void {
    if (gameOver || turn !== 'white') return;
    
    if (selected) {
      if (isValidMove(selected, [row, col])) {
        makeMove(selected, [row, col]);
      } else {
        setSelected(board[row][col]?.color === 'white' ? [row, col] : null);
      }
    } else {
      if (board[row][col]?.color === 'white') {
        setSelected([row, col]);
      }
    }
  }

  function resetGame(): void {
    setBoard(initBoard());
    setSelected(null);
    setTurn('white');
    setMoves(0);
    setGameOver(false);
    setWinner('');
  }

  const squareSize = (Dimensions.get('window').width - 32) / 8;

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.status}>
        {gameOver ? `${winner} wins!` : `${turn}'s turn`}
      </Text>
      <Surface style={styles.boardContainer}>
        {board.map((row, r) => (
          <View key={r} style={styles.row}>
            {row.map((piece, c) => {
              const isLight = (r + c) % 2 === 0;
              const isSelected = selected?.[0] === r && selected?.[1] === c;
              return (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.square,
                    { width: squareSize, height: squareSize },
                    { backgroundColor: isLight ? '#f0d9b5' : '#b58863' },
                    isSelected && styles.selected
                  ]}
                  onPress={() => handlePress(r, c)}
                >
                  <Text style={styles.piece}>
                    {piece ? PIECES[piece.type === piece.type.toUpperCase() ? piece.type : piece.type.toLowerCase()] : ''}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </Surface>
      <View style={styles.controls}>
        <Text>Moves: {moves}</Text>
        <Button mode="contained" onPress={resetGame}>New Game</Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center' },
  status: { marginBottom: 16 },
  boardContainer: { elevation: 4 },
  row: { flexDirection: 'row' },
  square: { justifyContent: 'center', alignItems: 'center' },
  selected: { borderWidth: 3, borderColor: '#f39c12' },
  piece: { fontSize: 32 },
  controls: { marginTop: 20, gap: 10, alignItems: 'center' }
});

export default ChessBoard;
