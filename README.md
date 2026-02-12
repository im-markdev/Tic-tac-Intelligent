# Tic-Tac-Toe Intelligent NPC

Welcome to my version of Tic-Tac-Toe. This project is a logic and component exercise in **React** featuring a minimally intelligent opponent.

## NPC Intelligence
The NPC follows a strategically imposed priority system:

1. **Attack:** If the NPC has 2 marks in a winning combo, it places the third one to win.
2. **Defense:** If the player has 2 marks and is about to win, the NPC blocks them immediately.
3. **Center Control:** If the center is free, the NPC takes it (the strongest position).
4. **Randomness:** If there are no critical moves, it chooses a free position at random.

## Technologies Used
* **React:** State and effect management.
* **Vite:** Build tool.
* **Hooks:** `useState` for the board and `useEffect` for the NPC's brain.
* **CSS3:** Custom styles and animations.

## How to test it
1. Clone the repository.
2. Run `npm install` to download dependencies.
3. Run `npm run dev` to start the local server.

---
Modified by [im-markdev](https://github.com/im-markdev)