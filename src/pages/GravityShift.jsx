import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../App.module.css';

export default function GravityShift() {
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const [gameOver, setGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Make canvas responsive
    const setCanvasSize = () => {
      const containerWidth = canvas.parentElement.clientWidth;
      canvas.width = Math.min(containerWidth - 40, 800);
      canvas.height = canvas.width * (500 / 800);
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    let animationFrameId;

    let bird = { x: 50, y: 250, width: 30, height: 30, gravity: 0.35, velocity: 0 }; // Lower gravity
    let pipes = [];
    let frame = 0;
    let currentScore = 0;

    const spawnPipe = () => {
      const gap = 220; // Massive gap for ease
      const height = Math.random() * (canvas.height - gap - 100) + 50;
      pipes.push({ x: canvas.width, y: 0, width: 60, height, type: 'top' });
      pipes.push({ x: canvas.width, y: height + gap, width: 60, height: canvas.height - height - gap, type: 'bottom' });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Deep Space Gradient Background
      const bgGrad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, canvas.width);
      bgGrad.addColorStop(0, '#1e293b');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      ctx.fillStyle = '#fff';
      for(let i=0; i<50; i++) {
        const x = (Math.sin(i * 123.4) + 1) * canvas.width / 2;
        const y = (Math.cos(i * 567.8) + 1) * canvas.height / 2;
        ctx.globalAlpha = 0.3 + Math.sin(frame/20 + i) * 0.2;
        ctx.fillRect(x, y, 2, 2);
      }
      ctx.globalAlpha = 1;

      if (!isStarted) {
        ctx.fillStyle = '#fff';
        ctx.font = '900 28px Outfit';
        ctx.textAlign = 'center';
        ctx.fillText('🚀 BOSHLASH UCHUN BOSING', canvas.width / 2, canvas.height / 2);
        
        ctx.fillStyle = '#38bdf8';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#38bdf8';
        ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
        ctx.shadowBlur = 0;
        
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      // Update bird
      bird.velocity += bird.gravity;
      bird.y += bird.velocity;

      if (bird.y < 0) { bird.y = 0; bird.velocity = 0; }
      else if (bird.y + bird.height > canvas.height) { bird.y = canvas.height - bird.height; bird.velocity = 0; }

      // Draw Player (Glowing Ship)
      ctx.fillStyle = '#38bdf8';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#38bdf8';
      ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
      ctx.shadowBlur = 0;

      // Pipes
      if (frame % 180 === 0) spawnPipe(); // Much slower spawning
      pipes.forEach((pipe, index) => {
        pipe.x -= 1.4; // Very slow speed
        
        // Pipe Gradient
        const pGrad = ctx.createLinearGradient(pipe.x, 0, pipe.x + pipe.width, 0);
        pGrad.addColorStop(0, '#f43f5e');
        pGrad.addColorStop(1, '#e11d48');
        ctx.fillStyle = pGrad;
        
        ctx.fillRect(pipe.x, pipe.y, pipe.width, pipe.height);
        
        // Collision
        if (
          bird.x < pipe.x + pipe.width &&
          bird.x + bird.width > pipe.x &&
          bird.y < pipe.y + pipe.height &&
          bird.y + bird.height > pipe.y
        ) {
          setGameOver(true);
          return;
        }

        if (pipe.x + pipe.width < 0) {
          pipes.splice(index, 1);
          if (pipe.type === 'top') {
            currentScore++;
            setScore(currentScore);
          }
        }
      });

      frame++;
      animationFrameId = requestAnimationFrame(draw);
    };

    const handleInput = () => {
      if (!isStarted) {
        setIsStarted(true);
        return;
      }
      bird.gravity *= -1;
      bird.velocity = 0;
    };

    window.addEventListener('mousedown', handleInput);
    const keyHandler = (e) => e.code === 'Space' && handleInput();
    window.addEventListener('keydown', keyHandler);

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousedown', handleInput);
      window.removeEventListener('keydown', keyHandler);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, [gameOver, isStarted]);

  const reset = () => {
    setGameOver(false);
    setIsStarted(false);
    setScore(0);
  };

  return (
    <div className={styles.app} style={{ flexDirection: 'column' }}>
      <button onClick={() => navigate('/')} style={{ position: 'absolute', top: 20, left: 20, padding: '10px 20px', borderRadius: 10, border: 'none', background: '#1e293b', color: '#fff', cursor: 'pointer' }}>Back</button>
      <h1 style={{ color: '#0f172a', marginBottom: 20 }}>Score: {score}</h1>
      <canvas ref={canvasRef} width={800} height={500} style={{ border: '4px solid #1e293b', borderRadius: 20, cursor: 'pointer' }} />
      {gameOver && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <h1>O'yin Tugadi!</h1>
            <p>Sizning balingiz: {score}</p>
            <button onClick={reset}>Qayta o'ynash</button>
            <button onClick={() => navigate('/')} style={{ marginLeft: 10, background: '#64748b' }}>Bosh sahifa</button>
          </div>
        </div>
      )}
    </div>
  );
}
