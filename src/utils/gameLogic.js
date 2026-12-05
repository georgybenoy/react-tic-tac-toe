export const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Main diagonal
  [2, 4, 6], // Anti-diagonal
];

export const INITIAL_BOARD = Array(9).fill(null);

export const INITIAL_SCORES = {
  X: 0,
  O: 0,
  draws: 0,
};

export const DIFFICULTIES = ['easy', 'medium', 'hard'];

/**
 * Checks the board against all 8 winning combinations.
 * @param {Array<'X' | 'O' | null>} board
 * @returns {{ winner: 'X' | 'O', line: [number, number, number] } | null}
 */
export function calculateWinner(board) {
  for (const line of WINNING_COMBINATIONS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        line,
      };
    }
  }
  return null;
}

/**
 * Returns true when every cell on the board is occupied.
 * @param {Array<'X' | 'O' | null>} board
 * @returns {boolean}
 */
export function isBoardFull(board) {
  return board.every((cell) => cell !== null);
}

/**
 * Returns indices of all unoccupied cells.
 * @param {Array<'X' | 'O' | null>} board
 * @returns {number[]}
 */
export function getAvailableMoves(board) {
  const moves = [];
  for (let i = 0; i < board.length; i += 1) {
    if (board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

function findImmediateWinningMove(board, player) {
  const available = getAvailableMoves(board);
  for (const idx of available) {
    const copy = [...board];
    copy[idx] = player;
    const result = calculateWinner(copy);
    if (result && result.winner === player) {
      return idx;
    }
  }
  return null;
}

function minimax(board, depth, isMaximizing, aiPlayer, humanPlayer, alpha, beta) {
  const result = calculateWinner(board);
  if (result) {
    return result.winner === aiPlayer ? 10 - depth : depth - 10;
  }
  if (isBoardFull(board)) {
    return 0;
  }

  const available = getAvailableMoves(board);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const idx of available) {
      board[idx] = aiPlayer;
      const score = minimax(board, depth + 1, false, aiPlayer, humanPlayer, alpha, beta);
      board[idx] = null;
      if (score > bestScore) bestScore = score;
      if (bestScore > alpha) alpha = bestScore;
      if (beta <= alpha) break;
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const idx of available) {
    board[idx] = humanPlayer;
    const score = minimax(board, depth + 1, true, aiPlayer, humanPlayer, alpha, beta);
    board[idx] = null;
    if (score < bestScore) bestScore = score;
    if (bestScore < beta) beta = bestScore;
    if (beta <= alpha) break;
  }
  return bestScore;
}

function getMinimaxMove(board, aiPlayer) {
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  const available = getAvailableMoves(board);
  if (available.length === 0) return null;

  let bestScore = -Infinity;
  let bestMoves = [];
  const copy = [...board];

  for (const idx of available) {
    copy[idx] = aiPlayer;
    const score = minimax(copy, 0, false, aiPlayer, humanPlayer, -Infinity, Infinity);
    copy[idx] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [idx];
    } else if (score === bestScore) {
      bestMoves.push(idx);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

/**
 * Selects the AI's next move index based on difficulty ('easy' | 'medium' | 'hard').
 * @param {Array<'X' | 'O' | null>} board
 * @param {'easy' | 'medium' | 'hard'} difficulty
 * @param {'X' | 'O'} aiPlayer
 * @returns {number | null}
 */
export function getBotMove(board, difficulty = 'medium', aiPlayer = 'O') {
  const available = getAvailableMoves(board);
  if (available.length === 0) return null;

  if (difficulty === 'easy') {
    return available[Math.floor(Math.random() * available.length)];
  }

  if (difficulty === 'medium') {
    const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
    const winMove = findImmediateWinningMove(board, aiPlayer);
    if (winMove !== null) return winMove;

    const blockMove = findImmediateWinningMove(board, humanPlayer);
    if (blockMove !== null) return blockMove;

    return available[Math.floor(Math.random() * available.length)];
  }

  return getMinimaxMove(board, aiPlayer);
}
