import type { Cell } from '../game/types';

interface TileProps {
  value: Cell;
  row: number;
  col: number;
}

export function Tile({ value }: TileProps) {
  if (!value) return null;
  
  return (
    <div className={`tile tile-${value}`}>
      {value}
    </div>
  );
}

export default Tile;