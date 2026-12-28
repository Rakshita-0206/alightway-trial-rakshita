import { useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectIntro } from './components/ProjectIntro';

export function App() {
  const scrollToEnquiry = useCallback(() => {
    const target = document.getElementById('enquire') ?? document.getElementById('about');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to main content
      </a>

      <Navbar onEnquireClick={scrollToEnquiry} />

      <main id="main-content">
        <Hero onEnquireClick={scrollToEnquiry} />
        <ProjectIntro onEnquireClick={scrollToEnquiry} />
      </main>
    </div>
  );
}

export default App;
