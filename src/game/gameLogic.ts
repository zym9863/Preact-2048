import type { Board, Cell, Direction, MoveResult } from './types';

/**
 * 创建空的4x4游戏板
 */
export function createEmptyBoard(): Board {
  return Array(4).fill(null).map(() => Array(4).fill(null));
}

/**
 * 获取空单元格位置
 */
export function getEmptyCells(board: Board): [number, number][] {
  const emptyCells: [number, number][] = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === null) {
        emptyCells.push([row, col]);
      }
    }
  }
  return emptyCells;
}

/**
 * 在随机空位置添加新数字（2或4）
 */
export function addRandomTile(board: Board): Board {
  const emptyCells = getEmptyCells(board);
  if (emptyCells.length === 0) return board;

  const newBoard = board.map(row => [...row]);
  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const [row, col] = emptyCells[randomIndex];
  newBoard[row][col] = Math.random() < 0.9 ? 2 : 4;
  
  return newBoard;
}

/**
 * 初始化游戏板（包含两个随机数字）
 */
export function initializeBoard(): Board {
  let board = createEmptyBoard();
  board = addRandomTile(board);
  board = addRandomTile(board);
  return board;
}

/**
 * 向左移动一行
 */
function moveRowLeft(row: Cell[]): { newRow: Cell[], score: number } {
  // 移除空值并压缩
  const filteredRow = row.filter(cell => cell !== null);
  const newRow: Cell[] = [];
  let score = 0;
  let i = 0;

  while (i < filteredRow.length) {
    if (i < filteredRow.length - 1 && filteredRow[i] === filteredRow[i + 1]) {
      // 合并相同数字
      const mergedValue = (filteredRow[i] as number) * 2;
      newRow.push(mergedValue);
      score += mergedValue;
      i += 2;
    } else {
      newRow.push(filteredRow[i]);
      i += 1;
    }
  }

  // 填充剩余位置为null
  while (newRow.length < 4) {
    newRow.push(null);
  }

  return { newRow, score };
}

/**
 * 旋转矩阵90度
 */
function rotateBoard(board: Board): Board {
  const newBoard: Board = Array(4).fill(null).map(() => Array(4).fill(null));
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      newBoard[col][3 - row] = board[row][col];
    }
  }
  return newBoard;
}

/**
 * 移动游戏板
 */
export function moveBoard(board: Board, direction: Direction): MoveResult {
  let workingBoard = board.map(row => [...row]);
  let totalScore = 0;

  // 根据方向旋转棋盘，使移动方向始终向左
  switch (direction) {
    case 'up':
      workingBoard = rotateBoard(rotateBoard(rotateBoard(workingBoard)));
      break;
    case 'down':
      workingBoard = rotateBoard(workingBoard);
      break;
    case 'right':
      workingBoard = rotateBoard(rotateBoard(workingBoard));
      break;
    // 'left'不需要旋转
  }

  // 对每一行执行左移
  const movedBoard = workingBoard.map(row => {
    const result = moveRowLeft(row);
    totalScore += result.score;
    return result.newRow;
  });

  // 将棋盘旋转回原方向
  let finalBoard = movedBoard;
  switch (direction) {
    case 'up':
      finalBoard = rotateBoard(finalBoard);
      break;
    case 'down':
      finalBoard = rotateBoard(rotateBoard(rotateBoard(finalBoard)));
      break;
    case 'right':
      finalBoard = rotateBoard(rotateBoard(finalBoard));
      break;
  }

  // 检查是否有移动发生
  const moved = !boardsEqual(board, finalBoard);

  return {
    newBoard: finalBoard,
    score: totalScore,
    moved
  };
}

/**
 * 检查两个棋盘是否相等
 */
function boardsEqual(board1: Board, board2: Board): boolean {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (board1[row][col] !== board2[row][col]) {
        return false;
      }
    }
  }
  return true;
}

/**
 * 检查是否可以移动
 */
export function canMove(board: Board): boolean {
  // 有空位就可以移动
  if (getEmptyCells(board).length > 0) {
    return true;
  }

  // 检查是否有相邻相同数字可以合并
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const current = board[row][col];
      // 检查右边
      if (col < 3 && current === board[row][col + 1]) {
        return true;
      }
      // 检查下面
      if (row < 3 && current === board[row + 1][col]) {
        return true;
      }
    }
  }

  return false;
}

/**
 * 检查是否获胜（达到2048）
 */
export function hasWon(board: Board): boolean {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === 2048) {
        return true;
      }
    }
  }
  return false;
}