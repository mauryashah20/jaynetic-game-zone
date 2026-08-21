import React from 'react';
import { motion } from 'framer-motion';

/**
 * DramaticFlyText: Splits text into words/letters that dramatically fly into the screen
 * with 3D perspective rotation, motion blur, and staggered timing upon scroll.
 */
export default function DramaticFlyText({
  text,
  className = '',
  accentWords = [],
  accentClassName = '',
  delay = 0,
  direction = 'up', // 'up', 'left', 'right', 'depth'
  stagger = 0.04,
  as = 'h2',
}) {
  const Component = motion[as] || motion.div;

  const words = text.split(' ');

  const getInitial = (i) => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -90, y: 30, rotateZ: -12, filter: 'blur(10px)', scale: 0.8 };
      case 'right':
        return { opacity: 0, x: 90, y: 30, rotateZ: 12, filter: 'blur(10px)', scale: 0.8 };
      case 'depth':
        return { opacity: 0, scale: 0.3, z: -200, rotateX: 60, filter: 'blur(14px)' };
      case 'up':
      default:
        return {
          opacity: 0,
          y: 80,
          rotateX: 65,
          rotateZ: i % 2 === 0 ? -4 : 4,
          filter: 'blur(10px)',
          scale: 0.85,
        };
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: (i) => getInitial(i),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      z: 0,
      scale: 1,
      rotateX: 0,
      rotateZ: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 110,
        mass: 0.9,
      },
    },
  };

  return (
    <Component
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      style={{ perspective: 1200, display: 'inline-block' }}
    >
      {words.map((word, i) => {
        const isAccent = accentWords.some((aw) =>
          word.toLowerCase().includes(aw.toLowerCase())
        );

        // Check if word contains newline break
        const hasBreak = word.includes('\n');
        const cleanWord = word.replace('\n', '');

        return (
          <React.Fragment key={i}>
            <motion.span
              custom={i}
              variants={itemVariants}
              className={`${isAccent ? accentClassName : ''}`}
              style={{
                display: 'inline-block',
                marginRight: '0.28em',
                transformOrigin: 'bottom center',
                willChange: 'transform, opacity, filter',
              }}
            >
              {cleanWord}
            </motion.span>
            {hasBreak && <br />}
          </React.Fragment>
        );
      })}
    </Component>
  );
}
