import React, { Suspense, lazy } from 'react';
import './styles/globals.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurLounge from './components/OurLounge';
import Services from './components/Services';
import GamesLibrary from './components/GamesLibrary';
import PricingMarquee from './components/PricingMarquee';
import Atmosphere from './components/Atmosphere';
import Reviews from './components/Reviews';
import BookingPromo from './components/BookingPromo';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <OurLounge />
        <Services />
        <GamesLibrary />
        <PricingMarquee />
        <Atmosphere />
        <Reviews />
        <BookingPromo />
      </main>
      <Contact />
    </>
  );
}
