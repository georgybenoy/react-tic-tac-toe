import { DIFFICULTIES } from '../utils/gameLogic';

const DIFFICULTY_LABELS = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

/**
 * Mode switcher (2 Players vs Bot) and difficulty level selector.
 */
function ModeSelector({ mode, difficulty, onModeChange, onDifficultyChange }) {
  return (
    <div className="mode-panel" aria-label="Game settings">
      <div className="segmented-control" role="group" aria-label="Game mode">
        <button
          type="button"
          className={`segment-btn ${mode === 'pvp' ? 'segment-btn--active' : ''}`.trim()}
          aria-pressed={mode === 'pvp'}
          onClick={() => onModeChange('pvp')}
        >
          2 Players
        </button>
        <button
          type="button"
          className={`segment-btn ${mode === 'bot' ? 'segment-btn--active' : ''}`.trim()}
          aria-pressed={mode === 'bot'}
          onClick={() => onModeChange('bot')}
        >
          vs Bot
        </button>
      </div>

      {mode === 'bot' && (
        <div
          className="difficulty-control"
          role="group"
          aria-label="Bot difficulty"
        >
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              type="button"
              className={`diff-btn diff-btn--${level} ${difficulty === level ? 'diff-btn--active' : ''}`.trim()}
              aria-pressed={difficulty === level}
              onClick={() => onDifficultyChange(level)}
            >
              {DIFFICULTY_LABELS[level]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ModeSelector;
