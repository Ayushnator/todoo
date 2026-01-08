import { useState } from "react";
import Block from "./components/Block.jsx";
import "./App.css";

const BOARD_SIZE = 9;
const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function App() {
  const [state, setState] = useState(Array(BOARD_SIZE).fill(null));
  const [currentTurn, setCurrentTurn] = useState("X");
  const [winner, setWinner] = useState(null);

  const checkWinner = (board) => {
    for (let combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] !== null && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    // Prevent clicking on filled cells or after game ends
    if (state[index] !== null || winner) {
      return;
    }

    // Update board
    const newState = [...state];
    newState[index] = currentTurn;
    setState(newState);

    // Check for winner
    const gameWinner = checkWinner(newState);
    if (gameWinner) {
      setWinner(gameWinner);
      return;
    }

    // Switch turn
    setCurrentTurn(currentTurn === "X" ? "O" : "X");
  };

  const resetGame = () => {
    setState(Array(BOARD_SIZE).fill(null));
    setCurrentTurn("X");
    setWinner(null);
  };

  const isBoardFull = state.every(cell => cell !== null);

  return (
    <div className="game-container">
      <h1>Tic Tac Toe</h1>
      
      <div className="status">
        {winner ? (
          <p className="winner-text">🎉 Player {winner} wins!</p>
        ) : isBoardFull ? (
          <p className="draw-text">It's a Draw!</p>
        ) : (
          <p className="turn-text">Current Turn: <span>{currentTurn}</span></p>
        )}
      </div>

      <div className="board">
        {[0, 1, 2].map(row => (
          <div key={row} className="row">
            {[0, 1, 2].map(col => {
              const index = row * 3 + col;
              return (
                <Block
                  key={index}
                  index={index}
                  value={state[index]}
                  onClick={() => handleClick(index)}
                />
              );
            })}
          </div>
        ))}
      </div>

      <button onClick={resetGame} className="reset-btn">Reset Game</button>
    </div>
  );
}
