import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../App.module.css';

export default function MathSprint() {
  const [question, setQuestion] = useState({ text: '', answer: 0 });
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const navigate = useNavigate();

  const generateQuestion = () => {
    const ops = ['+', '-', '*'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, ans;
    if (op === '*') {
      a = Math.floor(Math.random() * 10) + 2;
      b = Math.floor(Math.random() * 10) + 2;
      ans = a * b;
    } else {
      a = Math.floor(Math.random() * 50) + 1;
      b = Math.floor(Math.random() * 50) + 1;
      ans = op === '+' ? a + b : a - b;
    }
    setQuestion({ text: `${a} ${op} ${b}`, answer: ans });
  };

  useEffect(() => {
    if (isStarted && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsFinished(true);
    }
  }, [isStarted, timeLeft]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (parseInt(input) === question.answer) {
      setScore(s => s + 10);
      generateQuestion();
    } else {
      setScore(s => s - 5);
    }
    setInput('');
  };

  const start = () => {
    setIsStarted(true);
    generateQuestion();
  };

  return (
    <div className={styles.app} style={{ flexDirection: 'column' }}>
      <button onClick={() => navigate('/')} style={{ position: 'absolute', top: 20, left: 20, padding: '10px 20px', borderRadius: 10, border: 'none', background: '#1e293b', color: '#fff', cursor: 'pointer' }}>Back</button>
      {!isStarted ? (
        <div className={styles.modal} style={{ position: 'static' }}>
          <h1>Tayyormisiz?</h1>
          <p>30 soniya ichida imkon qadar ko'p misollarni yeching.</p>
          <button onClick={start}>Boshlash</button>
        </div>
      ) : (
        <>
          <div style={{ 
            fontSize: window.innerWidth < 768 ? 32 : 48, 
            fontWeight: 900, 
            color: '#1e293b', 
            marginBottom: 20,
            background: '#fff',
            width: window.innerWidth < 768 ? 80 : 100,
            height: window.innerWidth < 768 ? 80 : 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            border: `6px solid ${timeLeft < 10 ? '#ef4444' : '#3b82f6'}`,
            boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
          }}>{timeLeft}</div>
          
          <h2 style={{ fontSize: window.innerWidth < 768 ? 20 : 24, fontWeight: 700, color: '#64748b', marginBottom: 20 }}>Score: {score}</h2>
          
          <div style={{ 
            background: '#fff', 
            padding: window.innerWidth < 768 ? '40px 20px' : '60px 80px', 
            borderRadius: window.innerWidth < 768 ? 32 : 48, 
            boxShadow: '0 20px 50px rgba(0,0,0,0.05)', 
            textAlign: 'center',
            border: '1px solid #f1f5f9',
            width: '90%',
            maxWidth: 600
          }}>
            <h1 style={{ fontSize: window.innerWidth < 768 ? 48 : 84, fontWeight: 900, marginBottom: 40, color: '#0f172a' }}>{question.text}</h1>
            <form onSubmit={handleSubmit}>
              <input
                autoFocus
                type="number"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{ 
                  width: '100%', 
                  fontSize: window.innerWidth < 768 ? 24 : 40, 
                  padding: window.innerWidth < 768 ? '15px 20px' : '20px 30px', 
                  borderRadius: window.innerWidth < 768 ? 16 : 24, 
                  border: '3px solid #f1f5f9', 
                  textAlign: 'center',
                  background: '#f8fafc',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  color: '#1e293b'
                }}
              />
            </form>
          </div>
        </>
      )}

      {isFinished && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <h1>Vaqt Tugadi!</h1>
            <p>Sizning umumiy balingiz: {score}</p>
            <button onClick={() => window.location.reload()}>Qayta o'ynash</button>
            <button onClick={() => navigate('/')} style={{ marginLeft: 10, background: '#64748b' }}>Bosh sahifa</button>
          </div>
        </div>
      )}
    </div>
  );
}
