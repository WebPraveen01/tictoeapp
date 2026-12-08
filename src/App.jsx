import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [scores, setScores] = useState({
  X: 0,
  O: 0,
  draws: 0
});
const [winner, setWinner] = useState(null);
const [winningCells, setWinningCells] = useState([]);

  function handleCellClick(index) {
  if (winner || board[index] !== null) {
    return;
  }

  const updatedBoard = [...board];

  updatedBoard[index] = currentPlayer;

  setBoard(updatedBoard);

  const result = checkWinner(updatedBoard);

  if (result) {
    setWinner(result.winner);
    setWinningCells(result.cells);

    setScores(prev => ({
      ...prev,
      [result.winner]: prev[result.winner] + 1
    }));

  } else if (updatedBoard.every(cell => cell !== null)) {
    setWinner("Draw");

    setScores(prev => ({
      ...prev,
      draws: prev.draws + 1
    }));

  } else {
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  }
} 

 const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function checkWinner(currentBoard) {
  for (let pattern of winningPatterns) {
    let [a, b, c] = pattern;

    if (
      currentBoard[a] !== null &&
      currentBoard[a] === currentBoard[b] &&
      currentBoard[b] === currentBoard[c]
    ) {
      return {
        winner: currentBoard[a],
        cells: pattern
      };
    }
  }

  return null;
}
function restartRound() {
  setBoard(Array(9).fill(null));
  setCurrentPlayer("X");
  setWinner(null);
  setWinningCells([]);
}
function resetAll() {
  restartRound();

  setScores({
    X: 0,
    O: 0,
    draws: 0
  });
}
  return (
    <div className="app">
      <h1>Tic-Tac-Toe</h1>
      <div className="scores">
        <div className="score-card">
          <h3>Player X</h3>
          <p>X: {scores.X}</p>
        </div>

        <div className="score-card">
          <h3>Draws</h3>
          <p>{scores.draws}</p>
        </div>

        <div className="score-card">
          <h3>Player O</h3>
          <p>O: {scores.O}</p>
        </div>
      </div>
      <p>
        {winner === "Draw"
          ? "It's a Draw!"
          : winner
            ? `Player ${winner} Wins!`
            : `Player ${currentPlayer}'s Turn`}
      </p>
      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`cell ${
              cell === "X" ? "x-cell" : cell === "O" ? "o-cell" : ""
            } ${winningCells.includes(index) ? "winning-cell" : ""}`}
            type="button"
            onClick={() => handleCellClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      <div className="actions">
        <button onClick={restartRound}>
          {winner === "X" || winner === "O" ? "Play Again" : "Restart Round"}
        </button>

        <button onClick={resetAll}>Reset All</button>
      </div>
    </div>
  );
}


export default App;