import MarkIcon from './MarkIcon';

/**
 * Scoreboard tracking Player X wins, Draws, and Player O / Bot wins across rounds.
 */
function ScoreBoard({ scores, currentPlayer, winner, isDraw, mode }) {
  const isXActive = !winner && !isDraw && currentPlayer === 'X';
  const isOActive = !winner && !isDraw && currentPlayer === 'O';

  const xLabel = mode === 'bot' ? 'You (X)' : 'Player X';
  const oLabel = mode === 'bot' ? 'Bot (O)' : 'Player O';

  return (
    <section className="scoreboard" aria-label="Scoreboard">
      <div
        className={`score-tile score-tile--x ${isXActive ? 'score-tile--active' : ''} ${winner === 'X' ? 'score-tile--winner' : ''}`.trim()}
      >
        <div className="score-label">
          <MarkIcon player="X" className="score-mark" />
          <span>{xLabel}</span>
        </div>
        <span className="score-value">{scores.X}</span>
      </div>

      <div className={`score-tile score-tile--draws ${isDraw ? 'score-tile--draw-active' : ''}`.trim()}>
        <div className="score-label">
          <span>Draws</span>
        </div>
        <span className="score-value">{scores.draws}</span>
      </div>

      <div
        className={`score-tile score-tile--o ${isOActive ? 'score-tile--active' : ''} ${winner === 'O' ? 'score-tile--winner' : ''}`.trim()}
      >
        <div className="score-label">
          <MarkIcon player="O" className="score-mark" />
          <span>{oLabel}</span>
        </div>
        <span className="score-value">{scores.O}</span>
      </div>
    </section>
  );
}

export default ScoreBoard;
