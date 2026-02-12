import { use, useState } from "react";
import { useEffect } from "react";
import "./App.css";
import { Square } from "./assets/square.jsx";
import { TURNS, WINNER_COMBOS } from "./assets/turn.js";
import { checkWinner } from "./assets/winner.js";
import { WinnerModal } from "./assets/winnermodal.jsx";
function App() {

  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState(TURNS.X);
  const [winner, setWinner] = useState(null);
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X);
    setWinner(null);
  };

  const updateBoard = (index) => {
    if (board[index]) return;
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);
    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
    } else if (!newBoard.includes(null)) {
      setWinner(false); // Empate
    }
  };


  useEffect(() => {
    if (turn !== TURNS.O || winner !== null) return;
    let jugadaRealizada = null;
    for (const combo of WINNER_COMBOS) {
      let posicionVacia = null;
      let contadorX = 0;
      let contadorO = 0;
      combo.forEach((posicion) => {
        const ficha = board[posicion];
        if (ficha === TURNS.X) {
          contadorX++;
        }
        else if (ficha === TURNS.O) {
          contadorO++;
        }
        else if (ficha === null) {
          posicionVacia = posicion;
        }
      });
      if (contadorO === 2 && posicionVacia !== null) {
        jugadaRealizada = posicionVacia;
        break;
      } else if (contadorX === 2 && posicionVacia !== null) {
        jugadaRealizada = posicionVacia;
        break;
      }
    }
      if(jugadaRealizada === null){
        const libre=[];
        board.forEach((element, i) => {
          if (element === null) {
              libre.push(i);
          }
      });
      jugadaRealizada = libre[Math.floor(Math.random() * libre.length)];
    }
    const timeout = setTimeout(() => {
    if (jugadaRealizada !== null) {
      updateBoard(jugadaRealizada);
    }
  }, 500);
    
    return () => clearTimeout(timeout);
  }, [board,turn,winner]);
  
  return (
    <main className="board">
      <h1 className="title">Gato Esencial</h1>
      <section className="game">
        {board.map((_, index) => {
          return (
            <Square key={index} index={index} updateBoard={updateBoard}>
              {board[index]}
            </Square>
          );
        })}
      </section>
      <section className="turn">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>
      <button className="reset" onClick={resetGame}>
        <svg width="40" height="40">
          <use href="/sprite.svg#icon-reload"></use>
        </svg>
      </button>
      <WinnerModal winner={winner} resetGame={resetGame} />
    </main>
  );
}

export default App;
