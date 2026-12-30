import { useCallback, useEffect, useState } from 'react';
import { captureAttribution } from './lib/attribution';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectIntro } from './components/ProjectIntro';
import { Highlights } from './components/Highlights';
import { LocationSection } from './components/LocationSection';
import { Gallery } from './components/Gallery';
import { EnquirySection } from './components/EnquirySection';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { PrivacyModal } from './components/PrivacyModal';

export function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Capture utm_source, utm_campaign, utm_content, and fbclid immediately on page load
  useEffect(() => {
    captureAttribution();
  }, []);

  const scrollToEnquiry = useCallback(() => {
    const section = document.getElementById('enquire');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Gently focus the first input after smooth scroll finishes without jarring jump
      window.setTimeout(() => {
        const nameInput = document.getElementById('enquiry-name');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 650);
    }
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
        <EnquirySection />
        <FAQSection />
        <FinalCTA onEnquireClick={scrollToEnquiry} />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <MobileStickyCTA onEnquireClick={scrollToEnquiry} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}

export default App;
