import { useState } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import ScoreBoard from './components/ScoreBoard';
import {
  INITIAL_BOARD,
  INITIAL_SCORES,
  calculateWinner,
  isBoardFull,
} from './utils/gameLogic';
import './App.css';

function App() {
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [scores, setScores] = useState(INITIAL_SCORES);

  const winnerInfo = calculateWinner(board);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : null;
  const isDraw = !winner && isBoardFull(board);
  const isGameOver = Boolean(winner) || isDraw;

  function handleSquareClick(index) {
    // Ignore clicks on occupied squares or after the round has concluded.
    if (board[index] !== null || isGameOver) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;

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
      setCurrentPlayer((prevPlayer) => (prevPlayer === 'X' ? 'O' : 'X'));
    }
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

  return (
    <main className="app-shell">
      <div className="game-container">
        <header className="game-header">
          <h1 className="game-title">Tic-Tac-Toe</h1>
          <p className="game-subtitle">Two-player local match</p>
        </header>

        <ScoreBoard
          scores={scores}
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
        />

        <GameStatus
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
        />

        <Board
          board={board}
          currentPlayer={currentPlayer}
          winningLine={winningLine}
          winner={winner}
          isDraw={isDraw}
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
