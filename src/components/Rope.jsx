import React from "react";
import { useGame } from "../context/GameProvider";
import styles from "./Rope.module.css";

export default function Rope() {
  const { state } = useGame();

  return (
    <div className={styles.ropeArea}>
      {/* Fixed Center Line */}
      <div className={styles.centerLine}></div>
      
      <div
        className={styles.rope}
        style={{ transform: `translateX(${state.ropePosition}px)` }}
      >
        <video autoPlay loop muted src="/icon.mp4" className={styles.ropeVideo}></video>
      </div>
    </div>
  );
}
