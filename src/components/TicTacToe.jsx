import React, { useState } from 'react'
import './TicTacToe.css'
import circle_icon from '../assets/circle.png'
import cross_icon from '../assets/cross.png'
import clickSound from '../assets/click.wav';
import winSound from '../assets/win.wav';
import drawSound from '../assets/draw.wav';

function TicTacToe() {
  // 1. Use state to track the 9 squares (the board)
    const [board, setBoard] = useState(Array(9).fill(""));
    const [lock, setLock] = useState(false);
    const [status, setStatus] = useState("Tic Tac Toe");

    const clickAudio = new Audio(clickSound);
    const winAudio = new Audio(winSound);
    const drawAudio = new Audio(drawSound);

    // 2. Determine whose turn it is based on how many moves were made
    // Count how many non-empty strings are in the board array
    const moveCount = board.filter(x => x !== "").length;
    const xIsNext = moveCount % 2 === 0;

    const toggle = (index) => {
        // Stop if game is locked or square is already taken
        if (lock || board[index] !== "") return;
        clickAudio.play();

        const newBoard = [...board];
        newBoard[index] = xIsNext ? "x" : "o";
        setBoard(newBoard);
        
        checkWin(newBoard);
    }

    const checkWin = (currentBoard) => {
        const wins = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        for (let [a, b, c] of wins) {
            if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
                declareWinner(currentBoard[a]);
                return;
            }
        }

        // Check for draw (if all 9 squares are full and no winner)
        if (!currentBoard.includes("")) {
            setStatus("It's a Draw!");
            setLock(true);
            drawAudio.play();
        }
    }

    const declareWinner = (winner) => {
        setLock(true);
        winAudio.play();
        setStatus(winner === "x" ? "Cross Wins!" : "Circle Wins!");
    }

    const reset = () => {
        setBoard(Array(9).fill(""));
        setLock(false);
        setStatus("Tic Tac Toe");
        clickAudio.play();
    }
  return (
    <div className='container'>
            <h1 className='title'>{status}</h1>
            <div className='board'>
                {board.map((value, index) => (
                    <div 
                        key={index} 
                        className="boxes" 
                        onClick={() => toggle(index)}
                    >
                        {value === "x" && <img src={cross_icon} alt="x" />}
                        {value === "o" && <img src={circle_icon} alt="o" />}
                    </div>
                ))}
            </div>
            <button className='reset' onClick={reset}>Reset</button>
        </div>
  )
}

export default TicTacToe
