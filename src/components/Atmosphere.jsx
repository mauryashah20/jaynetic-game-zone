import React from 'react';
import { motion } from 'framer-motion';
import DramaticFlyText from './DramaticFlyText';
import styles from './Atmosphere.module.css';

const PHOTOS = [
  {
    id: 'corridor',
    src: '/images/atmosphere_corridor.jpg',
    alt: 'Neon-lit gaming corridor with orange and green ambient lights',
    label: 'The Corridor',
    wide: true,
    rot: -4,
  },
  {
    id: 'balloons',
    src: '/images/balloon_party.jpg',
    alt: 'Balloon cluster party setup in neon lounge',
    label: 'Party Ready',
    wide: false,
    rot: 4,
  },
  {
    id: 'beanbag',
    src: '/images/bean_bag_lounge.jpg',
    alt: 'Comfortable bean-bag seating area with gaming screens',
    label: 'Chill Zone',
    wide: false,
    rot: -3,
  },
  {
    id: 'props',
    src: '/images/prop_shelf.jpg',
    alt: 'Shelf with Mjolnir and fantasy axe prop weapons as decor',
    label: 'The Shelf',
    wide: false,
    rot: 5,
  },
  {
    id: 'ps5',
    src: '/images/ps5_zone.jpg',
    alt: 'Dual 55-inch PS5 gaming setup with orange wall',
    label: 'PS5 Zone',
    wide: false,
    rot: -4,
  },
];

export default function Atmosphere() {
  return (
    <section className={`${styles.section} section`} id="atmosphere" aria-label="Gallery — the vibe">
      <div className="container">
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label">The Vibe</p>
          </motion.div>

          <DramaticFlyText
            text="Not just a gaming café. This is the corridor."
            className={styles.heading}
            accentWords={['This', 'is', 'the', 'corridor.']}
            accentClassName={styles.accent}
            delay={0.1}
            direction="left"
            stagger={0.05}
            as="h2"
          />

          <motion.p
            className={styles.copy}
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Neon halls, comfy bean bags, and a wall that glows different every time you walk in.
          </motion.p>
        </div>

        {/* Gallery with 3D flying photo cards */}
        <div className={styles.grid} role="list">
          {PHOTOS.map(({ id, src, alt, label, wide, rot }, i) => (
            <motion.figure
              key={id}
              className={`${styles.photo} ${wide ? styles.photoWide : ''}`}
              initial={{
                opacity: 0,
                scale: 0.75,
                y: 80,
                rotateZ: rot,
                filter: 'blur(10px)',
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotateZ: 0,
                filter: 'blur(0px)',
              }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                delay: i * 0.1,
                duration: 0.75,
                ease: [0.16, 1, 0.3, 1],
              }}
              role="listitem"
              aria-label={label}
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 35px rgba(255, 122, 26, 0.3), 0 8px 30px rgba(0,0,0,0.5)',
                transition: { duration: 0.2 },
              }}
            >
              <div
                className={styles.photoImg}
                style={{ backgroundImage: `url(${src})` }}
                role="img"
                aria-label={alt}
              />
              <figcaption className={`mono ${styles.photoLabel}`}>{label}</figcaption>
              <div className={styles.photoOverlay} aria-hidden="true" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
