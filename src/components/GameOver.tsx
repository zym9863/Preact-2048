interface GameOverProps {
  gameOver: boolean;
  gameWon: boolean;
  onRestart: () => void;
}

export function GameOver({ gameOver, gameWon, onRestart }: GameOverProps) {
  if (!gameOver && !gameWon) return null;

  return (
    <div className="game-over-overlay">
      <div className="game-over-content">
        <h2 className="game-over-title">
          {gameWon ? '恭喜获胜！' : '游戏结束'}
        </h2>
        <button className="restart-button" onClick={onRestart}>
          重新开始
        </button>
      </div>
    </div>
  );
}

export default GameOver;