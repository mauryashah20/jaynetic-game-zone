import React from 'react';
import { motion } from 'framer-motion';
import {
  FiInstagram,
  FiYoutube,
  FiPhone,
  FiMapPin,
  FiMessageCircle,
} from 'react-icons/fi';
import DramaticFlyText from './DramaticFlyText';
import FooterEasterEgg from './FooterEasterEgg';
import styles from './Contact.module.css';

const SOCIALS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    color: '#25D366',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/jaynetic_gamezone',
    icon: <FiInstagram size={20} />,
    color: '#E1306C',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@jayneticzone',
    icon: <FiYoutube size={20} />,
    color: '#FF0000',
  },
];

const QUICK_LINKS = [
  { label: 'Lounge', to: '#lounge' },
  { label: 'Services', to: '#services' },
  { label: 'Games', to: '#games' },
  { label: 'Pricing', to: '#pricing' },
  { label: 'Gallery', to: '#atmosphere' },
  { label: 'Book Now', to: 'https://wa.me/918758173436' },
];

export default function Contact() {
  return (
    <footer className={styles.footer} id="book-and-contact" aria-label="Contact and footer">
      {/* Big CTA band */}
      <div className={styles.ctaBand}>
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial={{ opacity: 0, scale: 0.9, y: 60, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <DramaticFlyText
                text="Got a slot open right now?"
                className={styles.ctaHeading}
                accentWords={['right', 'now?']}
                accentClassName={styles.ctaAccent}
                delay={0.1}
                direction="left"
                stagger={0.06}
                as="h2"
              />
              <motion.p
                className={styles.ctaSub}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                Tap to WhatsApp. We'll sort you out in seconds.
              </motion.p>
            </div>
            <motion.a
              href="https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F"
              className={`btn-primary ${styles.ctaBtn}`}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-whatsapp-cta"
              whileHover={{ scale: 1.06, rotateZ: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Tap to WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className={styles.main}>
        <div className={`${styles.mainInner} container`}>
          {/* Brand col */}
          <motion.div
            className={styles.brandCol}
            initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.logo} aria-label="Jaynetic Game Zone">
              <span className={styles.logoJ}>J</span>AYNETIC
              <span className={styles.logoSub}>GAME ZONE</span>
            </div>
            <p className={styles.tagline}>
              Vadodara's neon gaming corridor.<br />
              Walk in, sit down, play.
            </p>
            <div className={styles.socials} role="list" aria-label="Social media links">
              {SOCIALS.map(({ id, label, href, icon, color }, i) => (
                <motion.a
                  key={id}
                  href={href}
                  className={styles.socialBtn}
                  style={{ '--social-color': color }}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} — Jaynetic Game Zone`}
                  role="listitem"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.2 + i * 0.1, type: 'spring' }}
                  whileHover={{ scale: 1.15, rotate: 8 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className={styles.linksCol}
            initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <p className={`section-label ${styles.colLabel}`}>Quick Links</p>
            <nav aria-label="Footer navigation">
              {QUICK_LINKS.map(({ label, to }, i) => (
                <motion.a
                  key={label}
                  href={to}
                  className={styles.footerLink}
                  whileHover={{ x: 6, color: 'var(--orange)' }}
                >
                  {label}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Contact info */}
          <motion.div
            className={styles.contactCol}
            initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className={`section-label ${styles.colLabel}`}>Find Us</p>
            <div className={styles.contactItem}>
              <FiPhone size={14} className={styles.contactIcon} />
              <a href="tel:+918758173436" className={`mono ${styles.contactVal}`}>
                +91 87581 73436
              </a>
            </div>
            <div className={styles.contactItem}>
              <FiMapPin size={14} className={styles.contactIcon} />
              <address className={styles.contactVal} style={{ fontStyle: 'normal' }}>
                Jaynetic Game Zone<br />Vadodara, Gujarat, India
              </address>
            </div>
            <div className={styles.contactItem}>
              <FiInstagram size={14} className={styles.contactIcon} />
              <a
                href="https://instagram.com/jaynetic_gamezone"
                className={styles.contactVal}
                target="_blank"
                rel="noopener noreferrer"
              >
                @Jaynetic Gamezone
              </a>
            </div>
          </motion.div>

          {/* 3D Prop Easter Egg */}
          <motion.div
            className={styles.easterEggCol}
            initial={{ opacity: 0, scale: 0.7, rotateY: 30 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 0.45, duration: 0.8, type: 'spring' }}
          >
            <FooterEasterEgg />
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className={`${styles.bottomInner} container`}>
          <p className={`mono ${styles.copyright}`}>
            © {new Date().getFullYear()} Jaynetic Game Zone. All rights reserved.
          </p>
          <p className={`mono ${styles.madeWith}`}>Built for real gamers.</p>
        </div>
      </div>
    </footer>
  );
}
