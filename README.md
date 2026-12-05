# React Tic-Tac-Toe

A responsive two-player **Tic-Tac-Toe** game built with React, Vite, HTML, and CSS. Features a dark slate interface, animated SVG marks, automatic win and draw detection, a multi-round scoreboard, and zero unnecessary external libraries.

## Features

- **Two-Player Local Gameplay**: Alternate turns between **Player X** and **Player O** on an interactive 3×3 board.
- **Turn & Status Banner**: Prominent live indicator showing whose turn it is, plus clear victory and draw announcements.
- **Automatic Win & Draw Detection**: Evaluates all 8 winning combinations (rows, columns, and diagonals) and detects full-board draws.
- **Winning Line Highlight**: Illuminates the three winning cells, dims non-winning cells, and animates a glowing SVG strike-through line across the winning combination.
- **Multi-Round Scoreboard**: Tracks **Player X**, **Draws**, and **Player O** scores across rounds.
- **Round & Match Controls**:
  - **Restart Game**: Clears the board for the next round while preserving current scores.
  - **New Game**: Resets both the board and all scoreboard counters to `0`.
- **Move Protection**: Blocks clicks on already occupied cells and disables remaining cells once a round concludes.
- **Responsive & Accessible UI**: Adapts cleanly across mobile and desktop viewports, includes subtle hover mark previews, ARIA labels/live regions, keyboard focus rings, and `prefers-reduced-motion` support.

## Tech Stack

- **React 19** (`useState` hook, functional components)
- **Vite 6** (`@vitejs/plugin-react`)
- **CSS3** (custom properties, CSS Grid, keyframe animations)
- **Inline SVG** for crisp `X` / `O` marks and winning strike overlays

## Project Structure

```text
react-tictactoe/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── components/
    │   ├── Board.jsx
    │   ├── GameStatus.jsx
    │   ├── MarkIcon.jsx
    │   ├── ScoreBoard.jsx
    │   └── Square.jsx
    └── utils/
        └── gameLogic.js
```

## Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)
- npm

### Installation & Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/georgybenoy/react-tic-tac-toe.git
   cd react-tic-tac-toe
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (by default `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |

## How Game Logic Works

Win detection lives in `src/utils/gameLogic.js`:

- `WINNING_COMBINATIONS` defines the 8 possible three-in-a-row index triplets (`[0, 1, 2]`, `[3, 4, 5]`, `[6, 7, 8]`, `[0, 3, 6]`, `[1, 4, 7]`, `[2, 5, 8]`, `[0, 4, 8]`, `[2, 4, 6]`).
- `calculateWinner(board)` checks each combination and returns `{ winner, line }` when matched, or `null` otherwise.
- `isBoardFull(board)` checks whether all 9 cells are filled so a draw is declared when no winner exists.
