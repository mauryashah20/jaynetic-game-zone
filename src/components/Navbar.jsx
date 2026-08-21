import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Lounge',    to: 'lounge' },
  { label: 'About',     to: 'about' },
  { label: 'Services',  to: 'services' },
  { label: 'Games',     to: 'games' },
  { label: 'Events',    to: 'events' },
  { label: 'Gallery',   to: 'atmosphere' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <div className={styles.inner}>
        {/* Logo */}
        <a href="/" className={styles.logo} aria-label="Jaynetic Game Zone home">
          <span className={styles.logoJ}>J</span>AYNETIC
          <span className={styles.logoSub}>GAME ZONE</span>
        </a>

        {/* Desktop nav */}
        <nav className={styles.links} aria-label="Primary navigation">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              smooth
              duration={600}
              offset={-80}
              className={styles.link}
              activeClass={styles.linkActive}
              spy
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F"
          className={styles.cta}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a slot via WhatsApp"
        >
          Book Now
        </a>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`} aria-hidden={!open}>
        <nav className={styles.drawerLinks}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              smooth
              duration={600}
              offset={-80}
              className={styles.drawerLink}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            href="https://wa.me/918758173436?text=Hey%2C+got+a+slot+open+right+now%3F"
            className={`btn-primary ${styles.drawerCta}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
}
