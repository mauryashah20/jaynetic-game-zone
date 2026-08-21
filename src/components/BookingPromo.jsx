import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiMessageCircle, FiCalendar, FiUsers, FiGift, FiBell } from 'react-icons/fi';
import DramaticFlyText from './DramaticFlyText';
import styles from './BookingPromo.module.css';

const LEFT_BULLETS = [
  { icon: FiCalendar, text: 'Book your slot on WhatsApp' },
  { icon: FiMessageCircle, text: 'Check live table/rig availability' },
  { icon: FiGift, text: 'Refer a friend, earn free minutes' },
];
const RIGHT_BULLETS = [
  { icon: FiUsers, text: 'Ask about party & balloon setups' },
  { icon: FiBell, text: 'Follow for offer drops on Instagram' },
];

/* Fake WhatsApp chat bubbles */
const CHAT = [
  { from: 'user', text: 'Hey, got a slot open right now?' },
  { from: 'jaynetic', text: 'Yeah! PS5 Bay 2 is free. Coming in?' },
  { from: 'user', text: '10 min, book it for me' },
  { from: 'jaynetic', text: 'Done ✅ Bay 2 reserved for you 🎮' },
];

export default function BookingPromo() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const phoneRotate = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -10]);
  const phoneScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.95]);

  return (
    <section
      className={`${styles.section} section`}
      id="booking"
      ref={sectionRef}
      aria-label="Book via WhatsApp"
    >
      <div className={`${styles.inner} container`}>
        {/* Left: feature bullets flying in from left */}
        <div className={styles.features}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label">Zero Friction Booking</p>
          </motion.div>

          <DramaticFlyText
            text="Book a slot. In 30 seconds flat."
            className={styles.heading}
            accentWords={['In', '30', 'seconds', 'flat.']}
            accentClassName={styles.accent}
            delay={0.1}
            direction="left"
            stagger={0.06}
            as="h2"
          />

          <motion.p
            className={styles.sub}
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            No app to download, no account to make. Just WhatsApp us and we'll
            sort your station in real time.
          </motion.p>

          <div className={styles.bullets}>
            {[...LEFT_BULLETS, ...RIGHT_BULLETS].map(({ icon: Icon, text }, i) => (
              <motion.div
                key={text}
                className={styles.bullet}
                initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  delay: 0.25 + i * 0.08,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ x: 8, transition: { duration: 0.15 } }}
              >
                <motion.div
                  className={styles.bulletIcon}
                  whileHover={{ rotate: 15, scale: 1.15 }}
                >
                  <Icon size={16} />
                </motion.div>
                <span>{text}</span>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F"
            className={`btn-primary ${styles.cta}`}
            target="_blank"
            rel="noopener noreferrer"
            id="whatsapp-book-cta"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.6, type: 'spring' }}
            whileHover={{ scale: 1.05 }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Message Us to Book
          </motion.a>
        </div>

        {/* Right: phone mockup swooping in with 3D rotation */}
        <motion.div
          className={styles.phoneSide}
          style={{ rotateZ: phoneRotate, scale: phoneScale }}
          initial={{ opacity: 0, x: 120, rotateY: -35, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.phone} aria-label="WhatsApp booking conversation mockup">
            {/* Phone chrome */}
            <div className={styles.phoneTop}>
              <div className={styles.phonePill} aria-hidden="true" />
            </div>
            {/* WhatsApp-style header */}
            <div className={styles.waHeader}>
              <div className={styles.waAvatar} aria-hidden="true">
                J
              </div>
              <div>
                <p className={styles.waName}>Jaynetic Game Zone</p>
                <p className={`mono ${styles.waStatus}`}>🟢 online</p>
              </div>
            </div>
            {/* Chat bubbles */}
            <div className={styles.chatArea}>
              {CHAT.map(({ from, text }, i) => (
                <motion.div
                  key={i}
                  className={`${styles.bubble} ${
                    from === 'user' ? styles.bubbleUser : styles.bubbleJaynetic
                  }`}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{
                    delay: 0.3 + i * 0.15,
                    duration: 0.45,
                    type: 'spring',
                    stiffness: 180,
                  }}
                >
                  {text}
                </motion.div>
              ))}
            </div>
            {/* Input bar */}
            <div className={styles.inputBar}>
              <span className={styles.inputPlaceholder}>Type a message…</span>
              <motion.div
                className={styles.sendBtn}
                aria-hidden="true"
                whileHover={{ scale: 1.2 }}
              >
                ↑
              </motion.div>
            </div>
          </div>
          <div className={styles.phoneGlow} aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
