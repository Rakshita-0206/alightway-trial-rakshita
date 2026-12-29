import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectIntro } from './components/ProjectIntro';
import { Highlights } from './components/Highlights';
import { LocationSection } from './components/LocationSection';
import { Gallery } from './components/Gallery';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { PrivacyModal } from './components/PrivacyModal';

export function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToEnquiry = useCallback(() => {
    const target = document.getElementById('enquire') ?? document.getElementById('contact-cta');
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
        <Highlights />
        <LocationSection />
        <Gallery />
        <FAQSection />
        <div id="contact-cta">
          <FinalCTA onEnquireClick={scrollToEnquiry} />
        </div>
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <MobileStickyCTA onEnquireClick={scrollToEnquiry} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}

export default App;
