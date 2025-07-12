import { useState, useEffect } from 'preact/hooks'
import './app.css'
import type { GameState, Direction } from './game/types'
import { 
  initializeBoard, 
  moveBoard, 
  addRandomTile, 
  canMove, 
  hasWon 
} from './game/gameLogic'
import GameBoard from './components/GameBoard'
import ScoreBoard from './components/ScoreBoard'
import GameOver from './components/GameOver'

export function App() {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: initializeBoard(),
    score: 0,
    gameOver: false,
    gameWon: false
  }))
  
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('2048-best-score')
    return saved ? parseInt(saved, 10) : 0
  })

  // 处理键盘输入
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (gameState.gameOver) return

      let direction: Direction | null = null
      
      switch (event.key) {
        case 'ArrowUp':
          direction = 'up'
          break
        case 'ArrowDown':
          direction = 'down'
          break
        case 'ArrowLeft':
          direction = 'left'
          break
        case 'ArrowRight':
          direction = 'right'
          break
        default:
          return
      }

      event.preventDefault()
      handleMove(direction)
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameState])

  // 移动方块
  const handleMove = (direction: Direction) => {
    if (gameState.gameOver) return

    const moveResult = moveBoard(gameState.board, direction)
    
    if (!moveResult.moved) return

    let newBoard = moveResult.newBoard
    const newScore = gameState.score + moveResult.score

    // 添加新方块
    newBoard = addRandomTile(newBoard)

    // 检查游戏状态
    const won = hasWon(newBoard)
    const over = !canMove(newBoard)

    // 更新最高分
    if (newScore > bestScore) {
      setBestScore(newScore)
      localStorage.setItem('2048-best-score', newScore.toString())
    }

    setGameState({
      board: newBoard,
      score: newScore,
      gameOver: over,
      gameWon: won
    })
  }

  // 重新开始游戏
  const restartGame = () => {
    setGameState({
      board: initializeBoard(),
      score: 0,
      gameOver: false,
      gameWon: false
    })
  }

  return (
    <div className="app">
      <div className="game-container">
        <header className="game-header">
          <h1 className="game-title">2048</h1>
          <div className="game-intro">
            使用方向键移动方块。当两个相同数字的方块相撞时，它们会合并！
          </div>
        </header>

        <div className="game-controls">
          <ScoreBoard score={gameState.score} bestScore={bestScore} />
          <button className="new-game-button" onClick={restartGame}>
            新游戏
          </button>
        </div>

        <div className="game-board-container">
          <GameBoard board={gameState.board} />
          <GameOver 
            gameOver={gameState.gameOver}
            gameWon={gameState.gameWon}
            onRestart={restartGame}
          />
        </div>

        <div className="game-instructions">
          <p><strong>如何游戏：</strong> 使用方向键移动方块。当两个相同数字的方块相撞时，它们会合并成一个！</p>
        </div>
      </div>
    </div>
  )
}
