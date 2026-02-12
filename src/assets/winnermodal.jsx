import { Square } from "./square.jsx";

export const WinnerModal = ({ winner, resetGame }) => {
    if (winner === null) return null;
    return (
        winner !== null && (
            <section className="winner">
                <div className="text">
                    <h2>{winner === false ? "Empate" : "Ganó:"}</h2>
                    <header className="win">{winner && <Square>{winner}</Square>}</header>
                    <footer>
                        <button onClick={resetGame}>Empezar de nuevo</button>
                    </footer>
                </div>
            </section>
        )
    );
};
