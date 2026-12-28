import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { DownloadsPage } from './components/DownloadsPage';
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

function normalizePath(pathname: string): '/' | '/downloads' {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return cleaned === '/downloads' ? '/downloads' : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<'/' | '/downloads'>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(() => getHashDoc());
  const [supportTopic, setSupportTopic] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setActiveLegalDoc(getHashDoc());
    };
    const onHashChange = () => {
      const doc = getHashDoc();
      if (doc) setActiveLegalDoc(doc);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigate = useCallback((href: string) => {
    if (href === '/downloads') {
      if (window.location.pathname !== '/downloads') {
        try {
          window.history.pushState(null, '', '/downloads');
        } catch {
          // Ignore history API restrictions
        }
      }
      setCurrentPath('/downloads');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href.startsWith('#') || href.startsWith('/#')) {
      const hash = href.startsWith('/#') ? href.slice(1) : href;
      const targetId = hash.slice(1);
      const wasDownloads = normalizePath(window.location.pathname) === '/downloads';

      if (wasDownloads) {
        try {
          window.history.pushState(null, '', `/${hash}`);
        } catch {
          // Ignore history API restrictions
        }
        setCurrentPath('/');
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          });
        });
      } else {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (normalizePath(window.location.pathname) !== '/') {
      try {
        window.history.pushState(null, '', '/');
      } catch {
        // Ignore history API restrictions
      }
      setCurrentPath('/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openLegal = useCallback((doc: LegalDocId) => {
    setActiveLegalDoc(doc);
    try {
      window.history.replaceState(null, '', `${window.location.pathname}#${doc}`);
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
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main>
        {currentPath === '/downloads' ? (
          <DownloadsPage onNavigateHome={() => navigate('/')} />
        ) : (
          <>
            <HeroSection onNavigate={navigate} />
            <ProjectsSection onRequestTopic={handleRequestTopic} onNavigate={navigate} />
            <PrinciplesSection />
            <AboutSection />
            <SupportSection selectedTopic={supportTopic} />
          </>
        )}
      </main>
      <Footer onOpenLegal={openLegal} onNavigate={navigate} />
      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={openLegal}
        onClose={closeLegal}
      />
    </div>
  );
}
