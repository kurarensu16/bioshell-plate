import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { BenefitsSection } from './components/BenefitsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MaterialSection } from './components/MaterialSection';
import { MissionSection } from './components/MissionSection';
import { ReadingProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { StudyColophon } from './components/StudyColophon';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream text-olive selection:bg-sage-soft selection:text-olive">
        {/* Subtle tactile paper grain overlay */}
        <div className="paper-grain" aria-hidden="true" />
        <ReadingProgressBar />

        <Navbar />

        <main>
          <Hero />
          <AboutSection />
          <MaterialSection />
          <ProcessSection />
          <BenefitsSection />
          <MissionSection />
          <StudyColophon />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
