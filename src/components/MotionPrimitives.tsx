import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2 as const,
};

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const MaskedReveal: React.FC<MaskedRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.div
      initial={{ y: '105%', opacity: 0.2 }}
      whileInView={{ y: '0%', opacity: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  </div>
);

interface EditorialFadeProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const EditorialFade: React.FC<EditorialFadeProps> = ({
  children,
  delay = 0,
  y = 20,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEWPORT_CONFIG}
    transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface DrawingRuleProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  delay?: number;
}

export const DrawingRule: React.FC<DrawingRuleProps> = ({
  orientation = 'horizontal',
  className = '',
  delay = 0,
}) => {
  if (orientation === 'vertical') {
    return (
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
        className={`origin-top bg-rule ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      className={`origin-left bg-rule ${className}`}
    />
  );
};

export const SectionAccentBar: React.FC<{ delay?: number; className?: string }> = ({
  delay = 0,
  className = '',
}) => (
  <motion.div
    aria-hidden="true"
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={VIEWPORT_CONFIG}
    transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
    className={`h-[1.5px] w-11 origin-left bg-olive/55 ${className}`}
  />
);

export const ReadingProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-olive/80"
    />
  );
};
