import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../App.module.css';

export default function OddOneOut() {
  const [level, setLevel] = useState(1);
  const [grid, setGrid] = useState([]);
  const [targetIndex, setTargetIndex] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const navigate = useNavigate();

  const generateLevel = () => {
    const size = Math.min(level + 1, 6);
    const total = size * size;
    const baseColor = {
      h: Math.floor(Math.random() * 360),
      s: 70 + Math.random() * 20,
      l: 40 + Math.random() * 20
    };
    const diff = Math.max(20 - level, 2);
    const targetColor = { ...baseColor, l: baseColor.l + diff };
    
    const newGrid = Array(total).fill(`hsl(${baseColor.h}, ${baseColor.s}%, ${baseColor.l}%)`);
    const targetIdx = Math.floor(Math.random() * total);
    newGrid[targetIdx] = `hsl(${targetColor.h}, ${targetColor.s}%, ${targetColor.l}%)`;
    
    setGrid(newGrid);
    setTargetIndex(targetIdx);
  };

  useEffect(() => {
    generateLevel();
  }, [level]);

  const handleClick = (index) => {
    if (index === targetIndex) {
      setLevel(l => l + 1);
    } else {
      setGameOver(true);
    }
  };

  return (
    <div className={styles.app} style={{ flexDirection: 'column' }}>
      <button onClick={() => navigate('/')} style={{ position: 'absolute', top: 20, left: 20, padding: '10px 20px', borderRadius: 10, border: 'none', background: '#1e293b', color: '#fff', cursor: 'pointer' }}>Back</button>
      <h1 style={{ color: '#0f172a', marginBottom: 20 }}>Level: {level}</h1>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: `repeat(${Math.sqrt(grid.length)}, 1fr)`, 
        gap: 10,
        background: '#fff',
        padding: 20,
        borderRadius: 20,
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        {grid.map((color, idx) => (
          <div
            key={idx}
            onClick={() => handleClick(idx)}
            style={{
              width: Math.min(400 / Math.sqrt(grid.length), 100),
              height: Math.min(400 / Math.sqrt(grid.length), 100),
              background: color,
              borderRadius: 8,
              cursor: 'pointer'
            }}
          />
        ))}
      </div>

      {gameOver && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <h1>O'yin Tugadi!</h1>
            <p>Siz {level} darajaga yetib keldingiz.</p>
            <button onClick={() => window.location.reload()}>Qayta o'ynash</button>
            <button onClick={() => navigate('/')} style={{ marginLeft: 10, background: '#64748b' }}>Bosh sahifa</button>
          </div>
        </div>
      )}
    </div>
  );
}
