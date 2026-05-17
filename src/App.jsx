import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';
import { useLenis } from './hooks/useLenis';
import { Loader } from './components/features/Loader';
import { CommandPalette } from './components/features/CommandPalette';
import { AIAssistant } from './components/features/AIAssistant';
import { ThemeToggle } from './components/features/ThemeToggle';
import { NoiseOverlay } from './components/effects/NoiseOverlay';
import { MouseGradient } from './components/effects/MouseGradient';
import { FloatingParticles } from './components/effects/FloatingParticles';
import { LightBeams } from './components/effects/LightBeams';
import { BackgroundGrid } from './components/effects/BackgroundGrid';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { DockNav } from './components/layout/DockNav';
import { Hero } from './components/sections/Hero';

const About = lazy(() => import('./components/sections/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('./components/sections/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() =>
  import('./components/sections/Projects').then((m) => ({ default: m.Projects }))
);
const Experience = lazy(() =>
  import('./components/sections/Experience').then((m) => ({ default: m.Experience }))
);
const Certifications = lazy(() =>
  import('./components/sections/Certifications').then((m) => ({ default: m.Certifications }))
);
const Contact = lazy(() =>
  import('./components/sections/Contact').then((m) => ({ default: m.Contact }))
);

function SectionFallback() {
  return <div className="min-h-[40vh]" aria-hidden />;
}

function BackgroundEffects() {
  const { isDark } = useTheme();

  return (
    <div className="bg-effects-layer fixed inset-0 z-0 pointer-events-none" aria-hidden>
      <BackgroundGrid />
      {isDark && (
        <>
          <LightBeams />
          <MouseGradient />
          <FloatingParticles />
        </>
      )}
      <NoiseOverlay />
    </div>
  );
}

function AppContent() {
  useLenis();
  const { isDark } = useTheme();

  return (
    <>
      <Loader />
      <BackgroundEffects />
      <ScrollProgress />
      <ThemeToggle />
      <CommandPalette />
      <AIAssistant />
      <DockNav />

      <main className="relative z-10 pb-24">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
        </Suspense>
      </main>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: isDark ? 'rgba(18,18,26,0.95)' : 'rgba(255,255,255,0.98)',
            color: isDark ? '#e4e4e7' : '#0f172a',
            border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(15,23,42,0.1)',
            backdropFilter: 'blur(12px)',
          },
          success: {
            iconTheme: { primary: '#60a5fa', secondary: isDark ? '#fff' : '#0f172a' },
          },
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
}
