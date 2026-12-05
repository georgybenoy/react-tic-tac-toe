import { useEffect, useState } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import ModeSelector from './components/ModeSelector';
import ScoreBoard from './components/ScoreBoard';
import {
  INITIAL_BOARD,
  INITIAL_SCORES,
  calculateWinner,
  getBotMove,
  isBoardFull,
} from './utils/gameLogic';
import './App.css';

const BOT_MOVE_DELAY_MS = 320;

function App() {
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [scores, setScores] = useState(INITIAL_SCORES);
  const [mode, setMode] = useState('pvp');
  const [difficulty, setDifficulty] = useState('medium');

  const winnerInfo = calculateWinner(board);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : null;
  const isDraw = !winner && isBoardFull(board);
  const isGameOver = Boolean(winner) || isDraw;
  const isBotTurn = mode === 'bot' && currentPlayer === 'O' && !isGameOver;

  function applyMove(index, player) {
    if (board[index] !== null || isGameOver) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = player;

    const nextWinner = calculateWinner(nextBoard);
    const nextDraw = !nextWinner && isBoardFull(nextBoard);

    setBoard(nextBoard);

    if (nextWinner) {
      setScores((prevScores) => ({
        ...prevScores,
        [nextWinner.winner]: prevScores[nextWinner.winner] + 1,
      }));
    } else if (nextDraw) {
      setScores((prevScores) => ({
        ...prevScores,
        draws: prevScores.draws + 1,
      }));
    } else {
      setCurrentPlayer(player === 'X' ? 'O' : 'X');
    }
  }

  useEffect(() => {
    if (!isBotTurn) {
      return undefined;
    }

    const timerId = setTimeout(() => {
      const botIndex = getBotMove(board, difficulty, 'O');
      if (botIndex !== null) {
        applyMove(botIndex, 'O');
      }
    }, BOT_MOVE_DELAY_MS);

    return () => clearTimeout(timerId);
  }, [isBotTurn, board, difficulty]);

  function handleSquareClick(index) {
    if (isBotTurn) {
      return;
    }
    applyMove(index, currentPlayer);
  }

  // Resets the board for another round while preserving accumulated scores.
  function handleRestartGame() {
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('X');
  }

  // Resets both the board and the scoreboard to start a completely fresh match.
  function handleNewGame() {
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('X');
    setScores(INITIAL_SCORES);
  }

  function handleModeChange(nextMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('X');
    setScores(INITIAL_SCORES);
  }

  function handleDifficultyChange(nextDifficulty) {
    if (nextDifficulty === difficulty) return;
    setDifficulty(nextDifficulty);
    setBoard(INITIAL_BOARD);
    setCurrentPlayer('X');
  }

  const subtitleText =
    mode === 'bot'
      ? `Single-player vs Bot (${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)})`
      : 'Two-player local match';

  return (
    <main className="app-shell">
      <div className="game-container">
        <header className="game-header">
          <h1 className="game-title">Tic-Tac-Toe</h1>
          <p className="game-subtitle">{subtitleText}</p>
        </header>

        <ModeSelector
          mode={mode}
          difficulty={difficulty}
          onModeChange={handleModeChange}
          onDifficultyChange={handleDifficultyChange}
        />

        <ScoreBoard
          scores={scores}
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
          mode={mode}
        />

        <GameStatus
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
          mode={mode}
        />

        <Board
          board={board}
          currentPlayer={currentPlayer}
          winningLine={winningLine}
          winner={winner}
          isDraw={isDraw}
          isBoardLocked={isBotTurn}
          onSquareClick={handleSquareClick}
        />

        <div className="controls">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleRestartGame}
          >
            Restart Game
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={handleNewGame}
          >
            New Game
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;
