import React from 'react';
import styles from './Calculator.module.css';

export default function Calculator({ onNumberClick, onClear, onEnter, onDelete, teamColor }) {
  const buttons = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫', 'Enter'];

  const handleClick = (btn) => {
    if (btn === 'C') onClear();
    else if (btn === 'Enter') onEnter();
    else if (btn === '⌫') onDelete();
    else onNumberClick(btn);
  };

  const containerClass = `${styles.calculator} ${teamColor === 'blue' ? styles.blueContainer : styles.redContainer}`;

  return (
    <div className={containerClass}>
      {buttons.map((btn) => (
        <button
          key={btn}
          onClick={() => handleClick(btn)}
          className={`
            ${styles.button}
            ${btn === 'Enter' ? styles.btnEnter : ''}
            ${btn === 'C' ? styles.btnClear : ''}
            ${btn === '⌫' ? styles.btnDel : ''}
          `}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}
