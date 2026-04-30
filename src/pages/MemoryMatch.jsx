import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../App.module.css';

const icons = ['🍎', '🍌', '🍓', '🍇', '🍒', '🍋', '🍉', '🍍'];

export default function MemoryMatch() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const combined = [...icons, ...icons];
    // Fisher-Yates Shuffle
    for (let i = combined.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [combined[i], combined[j]] = [combined[j], combined[i]];
    }
    setCards(combined.map((icon, index) => ({ id: index, icon })));
  }, []);

  const handleClick = (id) => {
    if (disabled || flipped.includes(id) || solved.includes(id)) return;
    
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].icon === cards[second].icon) {
        setSolved([...solved, first, second]);
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const isFinished = solved.length === cards.length && cards.length > 0;

  return (
    <div className={styles.app} style={{ flexDirection: 'column', padding: '20px' }}>
       <button onClick={() => navigate('/')} className={styles.backBtn}>Back</button>
      <h1 style={{ color: '#0f172a', marginBottom: 20, fontSize: 'clamp(24px, 5vw, 40px)' }}>Yurishlar: {moves}</h1>
      
      <div className={styles.memoryGrid}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleClick(card.id)}
            className={`${styles.memoryCard} ${flipped.includes(card.id) || solved.includes(card.id) ? styles.flipped : ""} ${solved.includes(card.id) ? styles.solved : ""}`}
          >
            <div className={styles.cardInner}>
              <div className={styles.cardFront}>?</div>
              <div className={styles.cardBack}>{card.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {isFinished && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <h1>Tabriklaymiz!</h1>
            <p>Siz {moves} ta yurishda barcha juftliklarni topdingiz!</p>
            <button onClick={() => window.location.reload()}>Yana o'ynash</button>
            <button onClick={() => navigate('/')} style={{ marginLeft: 10, background: '#64748b' }}>Bosh sahifa</button>
          </div>
        </div>
      )}
    </div>
  );
}
