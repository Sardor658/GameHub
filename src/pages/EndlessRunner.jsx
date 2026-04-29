import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../App.module.css';

export default function EndlessRunner() {
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const [gameOver, setGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(localStorage.getItem('runner-high') || 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const setCanvasSize = () => {
      const containerWidth = canvas.parentElement.clientWidth;
      canvas.width = Math.min(containerWidth - 40, 800);
      canvas.height = canvas.width * (500 / 800);
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    let animationFrameId;

    let player = { x: 50, y: 350, width: 40, height: 40, gravity: 0.6, jump: -12, velocity: 0, isJumping: false };
    let obstacles = [];
    let frame = 0;
    let currentScore = 0;

    const spawnObstacle = () => {
      obstacles.push({ x: canvas.width, y: 360, width: 30, height: 40 });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Floor
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 400, canvas.width, 2);

      if (!isStarted) {
        ctx.fillStyle = '#0f172a';
        ctx.font = '24px Outfit';
        ctx.textAlign = 'center';
        ctx.fillText('Boshlash uchun bosing yoki Space-ni bosing', canvas.width / 2, canvas.height / 2);
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(player.x, player.y, player.width, player.height);
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      // Player
      player.velocity += player.gravity;
      player.y += player.velocity;
      if (player.y > 360) {
        player.y = 360;
        player.velocity = 0;
        player.isJumping = false;
      }
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(player.x, player.y, player.width, player.height);

      // Obstacles
      if (frame % 100 === 0) spawnObstacle();
      obstacles.forEach((obs, index) => {
        obs.x -= 4 + currentScore / 1000; // Slower initial speed
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // Collision
        if (
          player.x < obs.x + obs.width &&
          player.x + player.width > obs.x &&
          player.y < obs.y + obs.height &&
          player.y + player.height > obs.y
        ) {
          setGameOver(true);
          if (currentScore > highScore) {
            localStorage.setItem('runner-high', Math.floor(currentScore));
          }
          return;
        }

        if (obs.x + obs.width < 0) {
          obstacles.splice(index, 1);
        }
      });

      currentScore += 0.1;
      setScore(Math.floor(currentScore));
      frame++;
      animationFrameId = requestAnimationFrame(draw);
    };

    const handleJump = () => {
      if (!isStarted) {
        setIsStarted(true);
        return;
      }
      if (!player.isJumping) {
        player.velocity = player.jump;
        player.isJumping = true;
      }
    };

    const keyHandler = (e) => (e.code === 'Space' || e.code === 'ArrowUp') && handleJump();
    window.addEventListener('keydown', keyHandler);
    window.addEventListener('mousedown', handleJump);

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', keyHandler);
      window.removeEventListener('mousedown', handleJump);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, [gameOver, isStarted]);

  return (
    <div className={styles.app} style={{ flexDirection: 'column' }}>
      <button onClick={() => navigate('/')} style={{ position: 'absolute', top: 20, left: 20, padding: '10px 20px', borderRadius: 10, border: 'none', background: '#1e293b', color: '#fff', cursor: 'pointer' }}>Back</button>
      <div style={{ display: 'flex', gap: 40, marginBottom: 20 }}>
        <h1 style={{ color: '#0f172a' }}>Score: {score}</h1>
        <h1 style={{ color: '#64748b' }}>High Score: {highScore}</h1>
      </div>
      <canvas ref={canvasRef} width={800} height={500} style={{ border: '4px solid #1e293b', borderRadius: 20, background: '#fff' }} />
      
      {gameOver && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <h1>O'yin Tugadi!</h1>
            <p>Score: {score}</p>
            <button onClick={() => window.location.reload()}>Qayta o'ynash</button>
            <button onClick={() => navigate('/')} style={{ marginLeft: 10, background: '#64748b' }}>Bosh sahifa</button>
          </div>
        </div>
      )}
    </div>
  );
}
