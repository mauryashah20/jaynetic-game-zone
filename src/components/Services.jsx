import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu } from 'react-icons/fi';
import { MdSportsEsports } from 'react-icons/md';
import { GiSteeringWheel, GiPartyPopper } from 'react-icons/gi';
import DramaticFlyText from './DramaticFlyText';
import styles from './Services.module.css';

const SERVICES = [
  {
    id: 'ps5',
    icon: MdSportsEsports,
    title: 'PS5 Zone',
    image: '/images/ps5_zone.jpg',
    desc: 'Dual 55″ setups. WWE 2K26, GTA, and the full PlayStation library on rotation. Bean-bag front row included.',
    color: 'orange',
    tag: 'Most Popular',
    flyDirection: 'left',
  },
  {
    id: 'pc',
    icon: FiCpu,
    title: 'Gaming PC Bay',
    image: '/images/pc_bay.jpg',
    desc: 'RGB rigs, ergonomic chairs, low-latency monitors. COD, competitive titles, and anything else you want to run.',
    color: 'green',
    tag: null,
    flyDirection: 'right',
  },
  {
    id: 'racing',
    icon: GiSteeringWheel,
    title: 'Racing Simulator',
    image: '/images/racing_rig.jpg',
    desc: 'Force-feedback wheel rig in a full cockpit seat. The Crew Motorfest, Forza Horizon — feel every kerb.',
    color: 'orange',
    tag: 'Fan Fave',
    flyDirection: 'left',
  },
  {
    id: 'lounge',
    icon: GiPartyPopper,
    title: 'Neon Lounge & Parties',
    image: '/images/balloon_party.jpg',
    desc: 'Book the whole space. Balloon setups, neon corridor, and the full station lineup for birthdays and group hangouts.',
    color: 'green',
    tag: null,
    flyDirection: 'right',
  },
];

export default function Services() {
  return (
    <section className={`${styles.section} section`} id="services" aria-label="Our services">
      <div className="container">
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label">What We Offer</p>
          </motion.div>

          <DramaticFlyText
            text="Pick your station. Start playing."
            className={styles.heading}
            accentWords={['Start', 'playing.']}
            accentClassName={styles.accent}
            delay={0.1}
            direction="depth"
            stagger={0.06}
            as="h2"
          />
        </div>

        <div className={styles.grid}>
          {SERVICES.map(({ id, icon: Icon, title, image, desc, color, tag, flyDirection }, i) => (
            <motion.div
              key={id}
              className={`${styles.card} ${styles[`card--${color}`]}`}
              initial={{
                opacity: 0,
                x: flyDirection === 'left' ? -90 : 90,
                y: 80,
                rotateY: flyDirection === 'left' ? 25 : -25,
                filter: 'blur(10px)',
                scale: 0.88,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotateY: 0,
                filter: 'blur(0px)',
                scale: 1,
              }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                delay: i * 0.12,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.25 },
              }}
              style={{ perspective: 1000 }}
            >
              {tag && (
                <motion.span
                  className={styles.tag}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
                >
                  {tag}
                </motion.span>
              )}
              <div className={styles.cardImageWrap}>
                <div
                  className={styles.cardImage}
                  style={{ backgroundImage: `url(${image})` }}
                  role="img"
                  aria-label={title}
                />
                <div className={styles.cardImageOverlay} />
                <motion.div
                  className={`${styles.iconWrap} ${styles[`icon--${color}`]}`}
                  whileHover={{ rotate: 15, scale: 1.15 }}
                >
                  <Icon size={24} />
                </motion.div>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </div>
              <div className={styles.cardGlow} aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
