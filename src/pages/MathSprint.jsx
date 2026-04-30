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
      <button onClick={() => navigate('/')} className={styles.backBtn}>Back</button>
      {!isStarted ? (
        <div className={styles.modal} style={{ position: 'static' }}>
          <h1>Tayyormisiz?</h1>
          <p>30 soniya ichida imkon qadar ko'p misollarni yeching.</p>
          <button onClick={start}>Boshlash</button>
        </div>
      ) : (
        <>
          <div className={styles.timerCircle} style={{ 
            border: `6px solid ${timeLeft < 10 ? '#ef4444' : '#3b82f6'}`,
          }}>{timeLeft}</div>
          
          <h2 className={styles.gameScore}>Score: {score}</h2>
          
          <div className={styles.mathCard}>
            <h1 className={styles.mathQuestion}>{question.text}</h1>
            <form onSubmit={handleSubmit}>
              <input
                autoFocus
                type="number"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className={styles.mathInput}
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
