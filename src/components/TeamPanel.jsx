import React, { useState } from "react";
import { useGame } from "../context/GameProvider";
import Calculator from "./Calculator";
import styles from "./TeamPanel.module.css";

export default function TeamPanel({ side, color, inverted }) {
  const { state, dispatch } = useGame();
  const [input, setInput] = useState("");

  const currentQuestionIndex = state.currentQuestionIndex[side];
  const question = state.questions[currentQuestionIndex];

  const handleSubmit = (val = input) => {
    if (!val) return;
    
    const isCorrect = parseInt(val) === question.answer;
    dispatch({
      type: "SUBMIT_ANSWER",
      payload: { side, isCorrect },
    });
    setInput("");
  };

  const handleCalcClick = (num) => {
    setInput((prev) => prev + num);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  const panelClass = `
    ${styles.panel} 
    ${color === 'blue' ? styles.blue : styles.red} 
    ${inverted ? styles.inverted : ""}
  `.trim();

  return (
    <div className={panelClass}>
      <div className={styles.scoreBadge}>Score: {state.scores[side]}</div>
      <h2>{side === "left" ? "1-Komanda" : "2-Komanda"}</h2>
      
      <div className={styles.questionBox}>
        <h3>{question?.text} = ?</h3>
      </div>

      <input
        type="number"
        className={styles.inputField}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Javob..."
      />
      
      <button className={styles.submitBtn} onClick={() => handleSubmit()}>Javob</button>

      <Calculator 
        onNumberClick={handleCalcClick} 
        onClear={handleClear} 
        onEnter={handleSubmit} 
        onDelete={handleDelete}
        teamColor={color}
      />
    </div>
  );
}
