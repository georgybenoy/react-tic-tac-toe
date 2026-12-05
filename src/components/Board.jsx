import Square from './Square';

const CELL_CENTERS = [15.4, 50, 84.6];

function getWinLineCoords(line) {
  if (!line || line.length !== 3) return null;
  const start = line[0];
  const end = line[2];

  const startRow = Math.floor(start / 3);
  const startCol = start % 3;
  const endRow = Math.floor(end / 3);
  const endCol = end % 3;

  return {
    x1: CELL_CENTERS[startCol],
    y1: CELL_CENTERS[startRow],
    x2: CELL_CENTERS[endCol],
    y2: CELL_CENTERS[endRow],
  };
}

/**
 * 3x3 interactive game board with winning-line highlight overlay.
 */
function Board({
  board,
  currentPlayer,
  winningLine,
  winner,
  isDraw,
  isBoardLocked,
  onSquareClick,
}) {
  const isGameOver = Boolean(winner) || isDraw;
  const winCoords = getWinLineCoords(winningLine);

  return (
    <div
      className={`board-wrapper ${winner ? `board-wrapper--win-${winner.toLowerCase()}` : ''} ${isDraw ? 'board-wrapper--draw' : ''}`.trim()}
    >
      <div className="board" role="grid" aria-label="Tic-Tac-Toe 3 by 3 board">
        {board.map((value, index) => {
          const isWinning = winningLine ? winningLine.includes(index) : false;
          const isDimmed = Boolean(winningLine) && !isWinning;

          return (
            <Square
              key={index}
              index={index}
              value={value}
              currentPlayer={currentPlayer}
              isWinning={isWinning}
              isDimmed={isDimmed}
              isGameOver={isGameOver}
              isBoardLocked={isBoardLocked}
              onClick={() => onSquareClick(index)}
            />
          );
        })}

        {winCoords && winner && (
          <svg
            className={`win-strike win-strike--${winner.toLowerCase()}`}
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <line
              x1={winCoords.x1}
              y1={winCoords.y1}
              x2={winCoords.x2}
              y2={winCoords.y2}
              className="win-strike-line"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

export default Board;
