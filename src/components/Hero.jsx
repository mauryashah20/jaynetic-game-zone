import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import DramaticFlyText from './DramaticFlyText';
import styles from './Hero.module.css';

export default function Hero() {
  const overlayRef = useRef(null);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax layers
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  /* Letterbox reveal: dark → lights snap on */
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.style.transform = 'scaleY(0)';
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className={`${styles.hero} scanlines`}
      id="lounge"
      ref={heroRef}
      aria-label="Jaynetic Game Zone hero"
    >
      {/* Letterbox veil (page-load cinematic reveal) */}
      <div className={styles.letterbox} ref={overlayRef} aria-hidden="true" />

      {/* Background poster wall with scroll parallax */}
      <motion.div className={styles.bgWrap} style={{ y: bgY, scale: bgScale }} aria-hidden="true">
        <div className={styles.bg} />
        {/* Orange/green ambient light bleed */}
        <div className={styles.lightOrange} />
        <div className={styles.lightGreen} />
      </motion.div>

      {/* Content */}
      <motion.div className={`${styles.content} container`} style={{ y: textY, opacity: textOpacity }}>
        <motion.div
          initial={{ opacity: 0, x: -60, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={`section-label ${styles.label}`}>
            ⚡ Vadodara's Neon Gaming Corridor
          </p>
        </motion.div>

        {/* Dramatic Fly-in Headline */}
        <div className={styles.headlineWrap}>
          <DramaticFlyText
            text="PLAY ANYTHING. FOR JUST ₹100."
            className={styles.headline}
            accentWords={['FOR', 'JUST', '₹100.']}
            accentClassName={styles.headlineAccent}
            delay={0.9}
            direction="up"
            stagger={0.06}
            as="h1"
          />
        </div>

        <motion.p
          className={styles.subhead}
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 1.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          PS5 · Gaming PC · Racing Simulator — walk in, sit down, play.
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F"
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
            id="hero-book-cta"
          >
            Book a Slot <FiArrowRight />
          </a>
          <a href="#pricing" className="btn-ghost" id="hero-rates-cta">
            See Rates
          </a>
        </motion.div>

        {/* Stat row */}
        <motion.div
          className={styles.stats}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {[
            { val: '3', label: 'Station Types' },
            { val: '₹50', label: 'Half-Hour' },
            { val: '5.0★', label: '38 Reviews' },
          ].map(({ val, label }) => (
            <div key={label} className={styles.stat}>
              <span className={`mono ${styles.statVal}`}>{val}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className={styles.scrollLine} />
        <span className={`mono ${styles.scrollText}`}>scroll</span>
      </motion.div>
    </section>
  );
}
