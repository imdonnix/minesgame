import React, { useState, useEffect } from "react";
import "../styles/MinesGame.scss"; // Custom styles for the game component

const generateBoard = (size: number, mineCount: number) => {
  const board = Array(size)
    .fill(null)
    .map(() => Array(size).fill(false));
  let minesPlaced = 0;

  while (minesPlaced < mineCount) {
    const row = Math.floor(Math.random() * size);
    const col = Math.floor(Math.random() * size);

    if (!board[row][col]) {
      board[row][col] = true; // true represents a mine
      minesPlaced++;
    }
  }
  return board;
};

const getMultiplier = (clickCount: number, mineCount: number) => {
  // Example multipliers can increase based on clicks
  const baseMultiplier = 1.15; // Base multiplier for the first click
  return baseMultiplier + (clickCount / mineCount) * 0.6; // Adjust multiplier growth
};

const MinesGame: React.FC = () => {
  const [size] = useState(5); // Board size (5x5)
  const [mineCount, setMineCount] = useState(5); // Default number of mines
  const [board, setBoard] = useState(generateBoard(size, mineCount));
  const [revealed, setRevealed] = useState(
    Array(size)
      .fill(null)
      .map(() => Array(size).fill(false))
  );
  const [gameOver, setGameOver] = useState(false);
  const [bet, setBet] = useState(0); // Bet amount input
  const [multiplier, setMultiplier] = useState(1.0); // Starting multiplier
  const [successfulClicks, setSuccessfulClicks] = useState(0); // Tracks successful clicks
  const [totalEarnings, setTotalEarnings] = useState(0); // Earnings based on bet and multiplier

  useEffect(() => {
    resetGame();
  }, [mineCount]); // Reset the game when mine count changes

  const handleClick = (row: number, col: number) => {
    if (gameOver || revealed[row][col]) return;

    const newRevealed = [...revealed];
    newRevealed[row][col] = true;
    setRevealed(newRevealed);

    if (board[row][col]) {
      setGameOver(true);
      setRevealed(
        Array(size)
          .fill(null)
          .map(() => Array(size).fill(true))
      ); // Reveal all tiles
    } else {
      const newSuccessfulClicks = successfulClicks + 1;
      const currentMultiplier = getMultiplier(newSuccessfulClicks, mineCount);
      const earningsForThisClick = bet * currentMultiplier;

      setTotalEarnings(totalEarnings + earningsForThisClick);
      setMultiplier(currentMultiplier);
      setSuccessfulClicks(newSuccessfulClicks);
    }
  };

  const resetGame = () => {
    setBoard(generateBoard(size, mineCount));
    setRevealed(
      Array(size)
        .fill(null)
        .map(() => Array(size).fill(false))
    );
    setGameOver(false);
    setSuccessfulClicks(0);
    setMultiplier(1.0);
    setTotalEarnings(0);
  };

  const handleMineCountChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setMineCount(parseInt(event.target.value));
  };

  const handleBetChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setBet(Math.floor(parseFloat(event.target.value))); // Ensure bet is a whole number
  };

  return (
    <div className="mines-game">
      <h1>Mines Gambling Game</h1>
      <p>Total Earnings: {totalEarnings.toFixed(2)} PHP</p>
      <p>Current Multiplier: {multiplier.toFixed(2)}x</p>

      <div className="bet-input">
        <label htmlFor="bet">Place your bet: </label>
        <input
          type="number"
          id="bet"
          value={bet}
          onChange={handleBetChange}
          min="1"
          step="1" // Ensure step is set to 1, so only whole numbers can be entered
        />
      </div>

      <div>
        <label htmlFor="mineCount">Select number of bombs: </label>
        <select
          id="mineCount"
          value={mineCount}
          onChange={handleMineCountChange}
        >
          <option value={1}>1 Bomb</option>
          <option value={2}>2 Bombs</option>
          <option value={3}>3 Bombs</option>
          <option value={4}>4 Bombs</option>
          <option value={5}>5 Bombs</option>
          <option value={6}>6 Bombs</option>
          <option value={7}>7 Bombs</option>
          <option value={8}>8 Bombs</option>
          <option value={9}>9 Bombs</option>
          <option value={10}>10 Bombs</option>
        </select>
      </div>

      <div className="grid">
        {board.map((row, rowIndex) => (
          <div className="row" key={rowIndex}>
            {row.map((cell, colIndex) => (
              <button
                key={colIndex}
                className={`tile ${
                  revealed[rowIndex][colIndex] ? "revealed" : ""
                }`}
                onClick={() => handleClick(rowIndex, colIndex)}
              >
                {revealed[rowIndex][colIndex] ? (cell ? "💣" : "") : ""}
              </button>
            ))}
          </div>
        ))}
        {gameOver && <button onClick={resetGame}>Restart Game</button>}
      </div>

    </div>
  );
};

export default MinesGame;
