import React from 'react';
import { motion } from 'framer-motion';
import DramaticFlyText from './DramaticFlyText';
import styles from './Reviews.module.css';

const POINTS = [
  'Wide variety of games — PS5 titles and racing simulators',
  'Modern setups, smooth gameplay, stunning graphics',
  'Lively, immersive atmosphere with a comfortable environment',
  'Well-maintained equipment — no lag, no excuses',
  'Friendly, helpful staff who actually know gaming',
  'Reasonable prices, excellent value for the experience',
];

export default function Reviews() {
  return (
    <section className={`${styles.section} section`} id="reviews" aria-label="Customer reviews">
      <div className="container">
        <div className={styles.inner}>
          {/* Left: Big rating stat slamming in */}
          <div className={styles.ratingBlock}>
            <motion.div
              className={styles.ratingWrap}
              initial={{
                opacity: 0,
                scale: 0.6,
                rotateX: 45,
                filter: 'blur(12px)',
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotateX: 0,
                filter: 'blur(0px)',
                y: 0,
              }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.85,
                type: 'spring',
                stiffness: 120,
                damping: 14,
              }}
            >
              <motion.span
                className={`mono ${styles.bigRating}`}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                5.0
              </motion.span>
              <div className={styles.stars} aria-label="5 out of 5 stars">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <motion.span
                      key={i}
                      className={styles.star}
                      initial={{ scale: 0, rotate: -45 }}
                      whileInView={{ scale: 1, rotate: 0, color: '#FFD700' }}
                      viewport={{ once: false }}
                      transition={{
                        delay: 0.3 + i * 0.1,
                        type: 'spring',
                        stiffness: 300,
                        damping: 12,
                      }}
                      aria-hidden="true"
                    >
                      ★
                    </motion.span>
                  ))}
              </div>
              <motion.p
                className={`mono ${styles.reviewCount}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                38 Google Reviews
              </motion.p>
              <motion.div
                className={styles.googleBadge}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: 0.85, duration: 0.5 }}
                aria-label="Verified on Google"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Verified on Google</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Review points shooting into screen */}
          <div className={styles.points}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-label">What People Say</p>
            </motion.div>

            <DramaticFlyText
              text="They keep coming back."
              className={styles.heading}
              accentWords={['coming', 'back.']}
              accentClassName={styles.accent}
              delay={0.1}
              direction="right"
              stagger={0.06}
              as="h2"
            />

            <ul className={styles.list} aria-label="Review summary points">
              {POINTS.map((point, i) => (
                <motion.li
                  key={i}
                  className={styles.listItem}
                  initial={{
                    opacity: 0,
                    x: 90,
                    filter: 'blur(8px)',
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    filter: 'blur(0px)',
                  }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    delay: 0.2 + i * 0.08,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{
                    x: 10,
                    color: 'var(--text-primary)',
                    transition: { duration: 0.15 },
                  }}
                >
                  <span className={styles.bullet} aria-hidden="true">
                    ›
                  </span>
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
