import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DramaticFlyText from './DramaticFlyText';
import styles from './GamesLibrary.module.css';

const GAMES = [
  {
    id: 'wwe',
    title: 'WWE 2K26',
    genre: 'Fighting / Sports',
    platform: 'PS5',
    color: '#FF2E63',
    emoji: '🥊',
    desc: 'Feel the roar of the crowd. Multiplayer bouts on the big screen.',
  },
  {
    id: 'gta',
    title: 'GTA VI',
    genre: 'Open World',
    platform: 'PS5',
    color: '#FF7A1A',
    emoji: '🌆',
    desc: 'Vice City returns — cinematic, chaotic, unmissable.',
  },
  {
    id: 'cod',
    title: 'Call of Duty',
    genre: 'FPS / Multiplayer',
    platform: 'PC',
    color: '#39FF6A',
    emoji: '🎯',
    desc: 'Low-latency PC rigs built for competitive play.',
  },
  {
    id: 'crew',
    title: 'The Crew Motorfest',
    genre: 'Racing',
    platform: 'Racing Rig',
    color: '#FF7A1A',
    emoji: '🏎️',
    desc: 'Force-feedback wheel. Cockpit seat. Full send.',
  },
  {
    id: 'venom',
    title: 'Venom: Lethal Protector',
    genre: 'Action',
    platform: 'PS5',
    color: '#9B59B6',
    emoji: '🕷️',
    desc: 'Swing through New York and unleash the symbiote.',
  },
];

export default function GamesLibrary() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['12%', '-12%']);

  return (
    <section
      className={`${styles.section} section`}
      id="games"
      ref={containerRef}
      aria-label="Games library"
    >
      <div className="container">
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">In The Library</p>
          </motion.div>

          <DramaticFlyText
            text="The games on the wall. Running right now."
            className={styles.heading}
            accentWords={['Running', 'right', 'now.']}
            accentClassName={styles.accent}
            delay={0.1}
            direction="up"
            stagger={0.05}
            as="h2"
          />
        </div>
      </div>

      {/* Horizontal scroll strip with 3D card fly-ins */}
      <div className={styles.scrollWrap} aria-label="Game cards carousel">
        <motion.div className={styles.strip} style={{ x }}>
          {GAMES.map(({ id, title, genre, platform, color, emoji, desc }, i) => (
            <motion.article
              key={id}
              className={styles.card}
              style={{ '--card-color': color }}
              initial={{
                opacity: 0,
                y: 100,
                rotateZ: i % 2 === 0 ? -6 : 6,
                scale: 0.8,
                filter: 'blur(8px)',
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotateZ: 0,
                scale: 1,
                filter: 'blur(0px)',
              }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                delay: i * 0.1,
                duration: 0.7,
                type: 'spring',
                stiffness: 120,
              }}
              whileHover={{
                scale: 1.08,
                boxShadow: `0 0 45px ${color}66, 0 12px 35px rgba(0,0,0,0.6)`,
                y: -12,
                rotateZ: 0,
              }}
              aria-label={`${title} — ${genre} on ${platform}`}
            >
              <div className={styles.cardTop}>
                <motion.span
                  className={styles.emoji}
                  aria-hidden="true"
                  whileHover={{ scale: 1.3, rotate: 15 }}
                >
                  {emoji}
                </motion.span>
                <span className={styles.platform}>{platform}</span>
              </div>
              <h3 className={styles.gameTitle}>{title}</h3>
              <p className={styles.genre}>{genre}</p>
              <p className={styles.desc}>{desc}</p>
              <div
                className={styles.cardGlow}
                style={{
                  background: `radial-gradient(circle at 30% 70%, ${color}33 0%, transparent 70%)`,
                }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="container">
        <motion.p
          className={`mono ${styles.hint}`}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 0.7, x: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          → more titles available at the lounge
        </motion.p>
      </div>
    </section>
  );
}
