import { useEffect, useState } from 'preact/hooks';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
}

export function ScoreBoard({ score, bestScore }: ScoreBoardProps) {
  const [prevScore, setPrevScore] = useState(score);
  const [isScoreAnimating, setIsScoreAnimating] = useState(false);
  
  useEffect(() => {
    if (score > prevScore) {
      setIsScoreAnimating(true);
      const timer = setTimeout(() => setIsScoreAnimating(false), 600);
      setPrevScore(score);
      return () => clearTimeout(timer);
    }
    setPrevScore(score);
  }, [score, prevScore]);
  
  return (
    <div className="score-container">
      <div className={`score-box ${isScoreAnimating ? 'score-animate' : ''}`}>
        <div className="score-label">分数</div>
        <div className="score-value">{score}</div>
      </div>
      <div className="score-box">
        <div className="score-label">最高分</div>
        <div className="score-value">{bestScore}</div>
      </div>
    </div>
  );
}

export default ScoreBoard;