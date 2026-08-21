import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DramaticFlyText from './DramaticFlyText';
import styles from './PricingMarquee.module.css';

const RATES = [
  { service: 'PS5', half: '₹50', hour: '₹100', icon: '🎮' },
  { service: 'Gaming PC', half: '₹50', hour: '₹100', icon: '🖥️' },
  { service: 'Racing Wheel', half: '₹50', hour: '₹100', icon: '🏎️' },
];

/* Live mock session timer */
function SessionTimer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const hh = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  return <span className={styles.timer}>{hh}:{mm}:{ss}</span>;
}

export default function PricingMarquee() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const boardY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);

  return (
    <section
      className={`${styles.section} section scanlines`}
      id="pricing"
      ref={sectionRef}
      aria-label="Pricing — Monsoon offer"
    >
      {/* CRT scanline veil */}
      <div className={styles.crtVeil} aria-hidden="true" />

      <div className="container">
        {/* Top bar with badge and live timer */}
        <motion.div
          className={styles.topBar}
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={`${styles.badge} mono`}>🌧 MONSOON OFFER</span>
          <div className={styles.liveSession}>
            <span className={styles.liveDot} aria-hidden="true" />
            <span
              className="mono"
              style={{
                fontSize: '0.7rem',
                color: 'var(--neon-green)',
                letterSpacing: '0.1em',
              }}
            >
              SESSION LIVE&nbsp;
            </span>
            <SessionTimer />
          </div>
        </motion.div>

        {/* Dramatic Headline */}
        <div style={{ marginBottom: '2rem' }}>
          <DramaticFlyText
            text="Play Anything for Just ₹100/hr"
            className={styles.tagline}
            accentWords={['Just', '₹100/hr']}
            accentClassName={styles.price}
            delay={0.1}
            direction="depth"
            stagger={0.06}
            as="h2"
          />
        </div>

        {/* Rate board flying in with 3D perspective rise */}
        <motion.div
          className={styles.rateBoard}
          style={{ y: boardY }}
          initial={{
            opacity: 0,
            rotateX: 40,
            scale: 0.88,
            filter: 'blur(12px)',
          }}
          whileInView={{
            opacity: 1,
            rotateX: 0,
            scale: 1,
            filter: 'blur(0px)',
          }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Pricing table"
        >
          {/* Header row */}
          <div className={`${styles.rateRow} ${styles.rateHeader}`}>
            <span>Station</span>
            <span>30 Min</span>
            <span>1 Hour</span>
          </div>
          {RATES.map(({ service, half, hour, icon }, i) => (
            <motion.div
              key={service}
              className={styles.rateRow}
              initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false }}
              transition={{ delay: 0.25 + i * 0.12, duration: 0.6 }}
              whileHover={{
                backgroundColor: 'rgba(255, 122, 26, 0.08)',
                paddingLeft: '2rem',
                transition: { duration: 0.2 },
              }}
            >
              <span className={styles.serviceName}>
                <span aria-hidden="true">{icon}</span> {service}
              </span>
              <span className={`mono ${styles.rateVal}`}>{half}</span>
              <span className={`mono ${styles.rateVal} ${styles.rateValHour}`}>{hour}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className={`mono ${styles.microcopy}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          No memberships. No hidden fees. Pay for the hour you play.
        </motion.p>

        <motion.a
          href="https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F"
          className={`btn-primary ${styles.cta}`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.6, duration: 0.6, type: 'spring' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Book via WhatsApp ↗
        </motion.a>
      </div>

      {/* Scrolling marquee ticker */}
      <div className={styles.tickerWrap} aria-hidden="true">
        <div className={styles.ticker}>
          {Array(6)
            .fill(
              'PS5 ₹100/hr · GAMING PC ₹100/hr · RACING WHEEL ₹100/hr · MONSOON OFFER · '
            )
            .map((t, i) => (
              <span key={i} className="mono">
                {t}
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
