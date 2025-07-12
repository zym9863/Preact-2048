import type { Board } from '../game/types';
import Tile from './Tile';

interface GameBoardProps {
  board: Board;
}

export function GameBoard({ board }: GameBoardProps) {
  return (
    <div className="game-board">
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div key={`${rowIndex}-${colIndex}`} className="grid-cell">
            <Tile 
              value={cell} 
              row={rowIndex} 
              col={colIndex} 
            />
          </div>
        ))
      )}
    </div>
  );
}

export default GameBoard;