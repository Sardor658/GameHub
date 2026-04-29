import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';

const games = [
  {
    id: 'tug-of-war',
    title: 'Arqon Tortish',
    description: 'Matematika misollarini yechib arqonni o\'z tomoningizga torting!',
    icon: '🪢',
    path: '/tug-of-war'
  },
  {
    id: 'gravity-shift',
    title: 'Antigravitatsiya',
    description: 'Koinotda gravitatsiyani o\'zgartirib to\'siqlardan o\'ting.',
    icon: '🚀',
    path: '/gravity-shift'
  },
  {
    id: 'memory-match',
    title: 'Xotira Mashqi',
    description: 'Anime qahramonlari juftligini toping va xotirangizni sinang.',
    icon: '🎴',
    path: '/memory-match'
  },
  {
    id: 'math-sprint',
    title: 'Tezkor Matematika',
    description: '30 soniya ichida imkon qadar ko\'p misollarni yeching.',
    icon: '⚡',
    path: '/math-sprint'
  },
  {
    id: 'odd-one-out',
    title: 'Rangli Rang',
    description: 'Guruh ichidagi farqli rangni toping. Daraja oshib boradi.',
    icon: '🎨',
    path: '/odd-one-out'
  },
  {
    id: 'endless-runner',
    title: 'To\'siqlardan Qochish',
    description: 'Sakrab to\'siqlardan o\'ting va rekord o\'rnating.',
    icon: '🏃',
    path: '/endless-runner'
  }
];

export default function Home() {
  const navigate = useNavigate();

  const handleScroll = () => {
    document.getElementById('games-grid').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>GameHub</div>
        <nav className={styles.nav}>
          <a href="#">O'yinlar</a>
          <a href="#">Reyting</a>
          <a href="#">Biz haqimizda</a>
        </nav>
        <div className={styles.profile}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" style={{ width: 40, borderRadius: '50%' }} />
        </div>
      </header>

      <section className={styles.hero}>
        <h1>O'z mahoratingizni sinab ko'ring!</h1>
        <p>6 ta interaktiv o'yin va global reyting. Hozir o'ynang va eng yuqori ballarni to'plang.</p>
        <button className={styles.cta} onClick={handleScroll}>Hozir o'ynash</button>
        
        <div className={styles.scrollIndicator} onClick={handleScroll}>
          <div className={styles.mouse}></div>
          <p>Scroll Down</p>
        </div>
      </section>

      <div id="games-grid" className={styles.grid}>
        {games.map((game) => (
          <div key={game.id} className={styles.card}>
            <div className={styles.cardIcon}>{game.icon}</div>
            <h3>{game.title}</h3>
            <p>{game.description}</p>
            <button className={styles.playBtn} onClick={() => navigate(game.path)}>
              O'ynash
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
