import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DramaticFlyText from './DramaticFlyText';
import styles from './OurLounge.module.css';

export default function OurLounge() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1, 0.95]);

  return (
    <section
      className={`${styles.section} section`}
      id="about"
      ref={sectionRef}
      aria-label="About our lounge"
    >
      <div className={`${styles.inner} container`}>
        {/* Image side - flies in with 3D perspective tilt on scroll */}
        <motion.div
          className={styles.imageWrap}
          style={{ rotateZ: imageRotate, scale: imageScale }}
          initial={{ opacity: 0, x: -120, rotateY: 35, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className={styles.image}
            aria-label="Jaynetic Game Zone corridor interior"
            role="img"
          />
          <motion.div
            className={styles.imageBadge}
            aria-label="Live sessions"
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <span className={styles.liveDot} aria-hidden="true" />
            <span className="mono">Sessions live now</span>
          </motion.div>
          <div className={styles.imageGlow} aria-hidden="true" />
        </motion.div>

        {/* Text side - Dramatic flying text */}
        <div className={styles.text}>
          <motion.div
            initial={{ opacity: 0, x: 80, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">Our Lounge</p>
          </motion.div>

          <DramaticFlyText
            text="This isn't a café that stuck a PS5 in the corner."
            className={styles.heading}
            accentWords={['PS5', 'corner.']}
            accentClassName={styles.accentLine}
            delay={0.1}
            direction="left"
            stagger={0.04}
            as="h2"
          />

          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Jaynetic Game Zone is an end-to-end gaming corridor — orange-lit walls,
            a racing rig that actually rumbles, and a PS5 lineup that runs non-stop.
            Walk in off the street. No membership card. No dress code.
            Just pick your station and game.
          </motion.p>

          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            We built the kind of space people used to have to fly to Mumbai for.
            Right here in Vadodara, by the hour.
          </motion.p>

          <motion.div
            className={styles.chips}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            {['Neon Corridor', 'Bean-Bag Lounge', 'Party Setup Ready', 'Open to Walk-ins'].map(
              (c, i) => (
                <motion.span
                  key={c}
                  className={styles.chip}
                  initial={{ opacity: 0, scale: 0.6, rotateZ: -8 }}
                  whileInView={{ opacity: 1, scale: 1, rotateZ: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.45 + i * 0.08, type: 'spring', stiffness: 220 }}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 122, 26, 0.25)' }}
                >
                  {c}
                </motion.span>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
