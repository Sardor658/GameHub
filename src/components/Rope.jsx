import React from "react";
import { useGame } from "../context/GameProvider";
import styles from "./Rope.module.css";

export default function Rope({ isMobile }) {
  const { state } = useGame();

  const transform = isMobile 
    ? `translateY(${state.ropePosition}px) rotate(90deg)`
    : `translateX(${state.ropePosition}px)`;

  return (
    <div className={`${styles.ropeArea} ${isMobile ? styles.vertical : ""}`}>
      {/* Fixed Center Line */}
      <div className={styles.centerLine}></div>
      
      {isMobile && <div className={styles.centerText}>arqon tortish</div>}
      
      <div
        className={styles.rope}
        style={{ transform }}
      >
        <video autoPlay loop muted src="/icon.mp4" className={styles.ropeVideo}></video>
      </div>
    </div>
  );
}
