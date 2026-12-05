/**
 * Crisp geometric SVG mark for Player X and Player O.
 */
function MarkIcon({ player, className = '', animate = false }) {
  if (player === 'X') {
    return (
      <svg
        viewBox="0 0 64 64"
        className={`mark-icon mark-x ${animate ? 'mark-animate' : ''} ${className}`.trim()}
        aria-hidden="true"
      >
        <line x1="16" y1="16" x2="48" y2="48" className="mark-stroke stroke-1" />
        <line x1="48" y1="16" x2="16" y2="48" className="mark-stroke stroke-2" />
      </svg>
    );
  }

  if (player === 'O') {
    return (
      <svg
        viewBox="0 0 64 64"
        className={`mark-icon mark-o ${animate ? 'mark-animate' : ''} ${className}`.trim()}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="17" className="mark-stroke circle-stroke" />
      </svg>
    );
  }

  return null;
}

export default MarkIcon;
