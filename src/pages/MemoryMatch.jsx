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
    const shuffled = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({ id: index, icon }));
    setCards(shuffled);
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
    <div className={styles.app} style={{ flexDirection: 'column' }}>
       <button onClick={() => navigate('/')} style={{ position: 'absolute', top: 20, left: 20, padding: '10px 20px', borderRadius: 10, border: 'none', background: '#1e293b', color: '#fff', cursor: 'pointer' }}>Back</button>
      <h1 style={{ color: '#0f172a', marginBottom: 20 }}>Yurishlar: {moves}</h1>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: cards.length > 0 ? 'repeat(auto-fit, minmax(80px, 1fr))' : 'repeat(4, 1fr)', 
        gap: window.innerWidth < 768 ? 10 : 20,
        width: '100%',
        maxWidth: 600,
        margin: '0 auto'
      }}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleClick(card.id)}
            style={{
              aspectRatio: '1/1',
              background: flipped.includes(card.id) || solved.includes(card.id) ? '#fff' : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: window.innerWidth < 768 ? 32 : 44,
              borderRadius: window.innerWidth < 768 ? 16 : 24,
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              transform: flipped.includes(card.id) ? 'rotateY(180deg) scale(1.05)' : 'none',
              boxShadow: flipped.includes(card.id) || solved.includes(card.id) 
                ? '0 10px 25px rgba(0,0,0,0.1)' 
                : '0 8px 16px rgba(0,0,0,0.2)',
              border: solved.includes(card.id) ? '3px solid #22c55e' : '1px solid rgba(255,255,255,0.1)'
            }}
          >
            {(flipped.includes(card.id) || solved.includes(card.id)) && (
              <span style={{ animation: 'popIn 0.3s ease' }}>{card.icon}</span>
            )}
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
