import MarkIcon from './MarkIcon';

/**
 * Prominent banner announcing the current turn, winner, or draw state.
 */
function GameStatus({ currentPlayer, winner, isDraw, mode }) {
  let statusClass = 'status-banner';
  let statusText = `Player ${currentPlayer}'s Turn`;
  let activePlayer = currentPlayer;

  if (winner) {
    statusClass += ` status-banner--win status-banner--${winner.toLowerCase()}`;
    if (mode === 'bot') {
      statusText = winner === 'X' ? 'You Win!' : 'Bot Wins!';
    } else {
      statusText = `Player ${winner} Wins!`;
    }
    activePlayer = winner;
  } else if (isDraw) {
    statusClass += ' status-banner--draw';
    statusText = "It's a Draw!";
    activePlayer = null;
  } else {
    statusClass += ` status-banner--turn-${currentPlayer.toLowerCase()}`;
    if (mode === 'bot') {
      statusText = currentPlayer === 'X' ? 'Your Turn (X)' : 'Bot is thinking...';
    }
  }

  return (
    <div className={statusClass} role="status" aria-live="polite">
      {activePlayer ? (
        <span className="status-badge">
          <MarkIcon player={activePlayer} className="status-mark" />
        </span>
      ) : (
        <span className="status-draw-dot" aria-hidden="true" />
      )}
      <span className="status-text">{statusText}</span>
    </div>
  );
}

export default GameStatus;
