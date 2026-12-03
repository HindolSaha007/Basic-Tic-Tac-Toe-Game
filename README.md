# Tic-Tac-Toe Web Game

An interactive, browser-based implementation of the classic **Tic-Tac-Toe** game built using HTML5, CSS3, and JavaScript. This project focuses on core frontend development concepts including DOM manipulation, event handling, and 2D array logic.

## Features

* **Two-Player Gameplay:** Supports alternating turns between Player `O` and Player `X`.
* **Move Validation:** Prevents players from overwriting already claimed boxes by disabling clicked buttons.
* **Automated Winner Detection:** Evaluates all 8 possible horizontal, vertical, and diagonal winning combinations after every move.
* **Winner Announcement Banner:** Displays a congratulatory message overlay once a winning pattern is matched and locks the remaining board.
* **Reset & New Game Controls:** Includes dedicated buttons to clear the board mid-match or start a fresh round after a win.

## Technologies Used

* **HTML5:** Semantic structure containing the 9-button game grid, message banner, and control buttons.
* **CSS3:** Flexbox alignment, responsive `vmin` sizing, box shadows, and utility classes (`.hide`) for toggling UI states.
* **JavaScript:** DOM selection (`querySelector`, `querySelectorAll`), `forEach` event listeners, boolean state toggling, and 2D array traversal.

## Project Structure

```text
TicTacToe/
├── index.html      # Main HTML structure and game board layout
├── style.css       # Styling, color palette, and responsive grid rules
└── app.js          # Game logic, turn tracking, and win-checking functions
```

## How It Works

1. **Grid Indexing:** The 9 grid buttons are indexed from `0` to `8`.
2. **Winning Patterns:** All 8 winning line combinations (`[0,1,2]`, `[3,4,5]`, `[6,7,8]`, `[0,3,6]`, `[1,4,7]`, `[2,5,8]`, `[0,4,8]`, `[2,4,6]`) are stored in a 2D array.
3. **Turn Management:** A boolean flag (`turnO`) alternates between `true` and `false` on each valid click to place `O` or `X`.
4. **Win Check:** After each turn, the `checkWinner()` function loops through the winning patterns and checks if all three corresponding boxes contain matching, non-empty symbols.

## Getting Started

1. Clone or download this repository to your local machine.
2. Open the project folder and double-click `index.html` to launch the game in any web browser.
