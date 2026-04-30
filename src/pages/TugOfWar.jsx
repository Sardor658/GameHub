import React from "react";
import TeamPanel from "../components/TeamPanel";
import { useNavigate } from "react-router-dom";
import Rope from "../components/Rope";
import { GameProvider, useGame } from "../context/GameProvider";
import styles from "../App.module.css";

function GameContent() {
  const { state, resetGame } = useGame();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`${styles.app} ${isMobile ? styles.mobileGame : ""}`}>
      <button className={styles.backBtn} onClick={() => navigate("/")}>Back</button>
      <TeamPanel side="left" color="blue" inverted={isMobile} />

      <div className={styles.centerArea}>
        <Rope isMobile={isMobile} />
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
