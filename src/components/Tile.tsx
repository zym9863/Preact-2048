import type { Cell } from '../game/types';
import { useEffect, useState } from 'preact/hooks';

interface TileProps {
  value: Cell;
  row: number;
  col: number;
}

export function Tile({ value }: TileProps) {
  const [isNew, setIsNew] = useState(false);
  
  useEffect(() => {
    if (value) {
      setIsNew(true);
      const timer = setTimeout(() => setIsNew(false), 300);
      return () => clearTimeout(timer);
    }
  }, [value]);
  
  if (!value) return null;
  
  return (
    <div 
      className={`tile tile-${value} ${isNew ? 'tile-new' : ''}`}
      style={{
        animation: isNew ? 'tileAppear 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)' : undefined
      }}
    >
      {value}
    </div>
  );
}

export default Tile;