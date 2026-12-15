import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal, type LegalDocId } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SupportSection } from './components/SupportSection';

function getHashDoc(): LegalDocId | null {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'impressum' || hash === 'datenschutz' || hash === 'agb') {
    return hash;
  }
  return null;
}

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(() => getHashDoc());
  const [supportTopic, setSupportTopic] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      const doc = getHashDoc();
      if (doc) setActiveLegalDoc(doc);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openLegal = useCallback((doc: LegalDocId) => {
    setActiveLegalDoc(doc);
    try {
      window.history.replaceState(null, '', `#${doc}`);
    } catch {
      // Ignore history API restrictions
    }
  }, []);

  const closeLegal = useCallback(() => {
    setActiveLegalDoc(null);
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      // Ignore history API restrictions
    }
  }, []);

  const handleRequestTopic = useCallback((topic: string) => {
    setSupportTopic(topic);
    const el = document.getElementById('kundenservice');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#08080c] text-[#f4f3fb]">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection onRequestTopic={handleRequestTopic} />
        <PrinciplesSection />
        <AboutSection />
        <SupportSection selectedTopic={supportTopic} />
      </main>
      <Footer onOpenLegal={openLegal} />
      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={openLegal}
        onClose={closeLegal}
      />
    </div>
  );
}
