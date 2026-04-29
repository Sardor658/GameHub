import React from "react";
import TeamPanel from "../components/TeamPanel";
import Rope from "../components/Rope";
import { GameProvider, useGame } from "../context/GameProvider";
import styles from "../App.module.css";

function GameContent() {
  const { state, resetGame } = useGame();

  return (
    <div className={styles.app}>
      <TeamPanel side="left" color="blue" />

      <div className={styles.centerArea}>
        <Rope />
      </div>

      <TeamPanel side="right" color="red" />

      {state.gameStatus === 'finished' && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <h1>
              {state.winner === 'draw' 
                ? "Durrang!" 
                : `${state.winner === 'left' ? '1-Komanda' : '2-Komanda'} G'alaba Qozondi!`}
            </h1>
            <p>Score: {state.scores.left} - {state.scores.right}</p>
            <button onClick={resetGame}>Yana o'ynash</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TugOfWar() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}
