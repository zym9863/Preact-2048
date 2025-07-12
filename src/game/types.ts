export type Cell = number | null;
export type Board = Cell[][];
export type Direction = 'up' | 'down' | 'left' | 'right';

export interface GameState {
  board: Board;
  score: number;
  gameOver: boolean;
  gameWon: boolean;
}

export interface MoveResult {
  newBoard: Board;
  score: number;
  moved: boolean;
}