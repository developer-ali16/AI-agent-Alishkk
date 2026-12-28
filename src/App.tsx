import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { TopProblemsSection } from './components/TopProblemsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'ali_portfolio_theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access issues
    }
  }, [isDark]);

  const handleToggleDark = () => setIsDark((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#14171A] transition-colors duration-200 dark:bg-[#0B0F14] dark:text-[#F0F3F7]">
        {/* Fixed architectural drafting grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 page-blueprint-grid transition-colors duration-200"
        />
        {/* Subtle blue & yellow ambient architectural wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-200 dark:opacity-75"
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(ellipse 65% 45% at 88% 8%, rgba(69, 132, 182, 0.16), transparent 70%), radial-gradient(ellipse 50% 35% at 8% 48%, rgba(255, 222, 87, 0.06), transparent 72%)'
              : 'radial-gradient(ellipse 65% 45% at 88% 8%, rgba(69, 132, 182, 0.08), transparent 70%), radial-gradient(ellipse 50% 35% at 8% 48%, rgba(255, 222, 87, 0.11), transparent 72%)',
          }}
        />

        <div className="relative z-10">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#14171A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-[#FFDE57] dark:focus:text-[#14171A]"
          >
            Skip to main content
          </a>
          <Navbar isDark={isDark} onToggleDark={handleToggleDark} />
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <TopProblemsSection />
            <ProjectsSection isDark={isDark} />
            <JourneySection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
