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
