import MarkIcon from './MarkIcon';

/**
 * Individual cell on the 3x3 Tic-Tac-Toe board.
 */
function Square({
  value,
  index,
  currentPlayer,
  isWinning,
  isDimmed,
  isGameOver,
  isBoardLocked,
  onClick,
}) {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;
  const isOccupied = value !== null;
  const isDisabled = isOccupied || isGameOver || isBoardLocked;

  const stateClasses = [
    'square',
    value ? `square--${value.toLowerCase()}` : '',
    isWinning ? 'square--winning' : '',
    isDimmed ? 'square--dimmed' : '',
    !isDisabled ? 'square--interactive' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = isOccupied
    ? `Row ${row}, Column ${col}: ${value}`
    : `Row ${row}, Column ${col}: Empty`;

  return (
    <button
      type="button"
      className={stateClasses}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
    >
      {value ? (
        <MarkIcon player={value} animate />
      ) : (
        !isDisabled && (
          <span className="square-preview" aria-hidden="true">
            <MarkIcon player={currentPlayer} />
          </span>
        )
      )}
    </button>
  );
}

export default Square;
