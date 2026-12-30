import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { DownloadsPage } from './components/DownloadsPage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalPage, type LegalDocId } from './components/LegalPage';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SupportSection } from './components/SupportSection';

type AppPath = '/' | '/downloads' | '/impressum' | '/datenschutz' | '/agb';

const SITE_ORIGIN = 'https://www.sseasum.eu';

const PAGE_META: Record<AppPath, { title: string; description: string }> = {
  '/': {
    title: 'StarYak Studios Entwicklungen – Apps, Software & Mehr',
    description:
      'StarYak Studios Entwicklungen entwickelt Web- und Mobile-Apps sowie Software – schnell, klar und datenschutzfreundlich. Jetzt StarYak Chat kostenlos im Browser testen.',
  },
  '/downloads': {
    title: 'Downloads – StarYak Chat',
    description:
      'StarYak Chat für dein System: iOS-Profil für iPhone und iPad über www.staryak.chat/iosdown, Android-App als APK sowie kommende Apps für Windows und Linux.',
  },
  '/impressum': {
    title: 'Impressum – StarYak Studios',
    description:
      'Impressum und Angaben gemäß § 5 DDG von StarYak Studios Entwicklungen – Apps, Software & Mehr.',
  },
  '/datenschutz': {
    title: 'Datenschutz – StarYak Studios',
    description:
      'Datenschutzerklärung von StarYak Studios Entwicklungen und StarYak Chat: verarbeitete Daten, Hosting, Auftragsverarbeiter und deine Rechte nach DSGVO.',
  },
  '/agb': {
    title: 'AGB – StarYak Studios',
    description:
      'Allgemeine Geschäftsbedingungen (AGB) für die Nutzung von StarYak Chat.',
  },
};

function getLegacyHashPath(): AppPath | null {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'impressum' || hash === 'datenschutz' || hash === 'agb') {
    return `/${hash}`;
  }
  return null;
}

function normalizePath(pathname: string): AppPath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (
    cleaned === '/downloads' ||
    cleaned === '/impressum' ||
    cleaned === '/datenschutz' ||
    cleaned === '/agb'
  ) {
    return cleaned;
  }
  return '/';
}

function getLegalDocFromPath(path: AppPath): LegalDocId | null {
  if (path === '/impressum') return 'impressum';
  if (path === '/datenschutz') return 'datenschutz';
  if (path === '/agb') return 'agb';
  return null;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppPath>(() => {
    const legacy = getLegacyHashPath();
    return legacy ?? normalizePath(window.location.pathname);
  });
  const [supportTopic, setSupportTopic] = useState('');

  useEffect(() => {
    const legacy = getLegacyHashPath();
    if (legacy) {
      try {
        window.history.replaceState(null, '', legacy);
      } catch {
        // Ignore history API restrictions
      }
      setCurrentPath(legacy);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const onPopState = () => {
      const hashLegacy = getLegacyHashPath();
      if (hashLegacy) {
        try {
          window.history.replaceState(null, '', hashLegacy);
        } catch {
          // Ignore history API restrictions
        }
        setCurrentPath(hashLegacy);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      setCurrentPath(normalizePath(window.location.pathname));
    };

    const onHashChange = () => {
      const hashLegacy = getLegacyHashPath();
      if (hashLegacy) {
        try {
          window.history.replaceState(null, '', hashLegacy);
        } catch {
          // Ignore history API restrictions
        }
        setCurrentPath(hashLegacy);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_META[currentPath];
    document.title = meta.title;

    let descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.name = 'description';
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.content = meta.description;

    const canonicalUrl = `${SITE_ORIGIN}${currentPath}`;
    const canonicalLinks = document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLinks.length === 0) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      document.head.appendChild(link);
    } else {
      canonicalLinks[0].href = canonicalUrl;
      for (let i = 1; i < canonicalLinks.length; i++) {
        canonicalLinks[i].remove();
      }
    }
  }, [currentPath]);

  const navigate = useCallback((href: string) => {
    if (
      href === '/downloads' ||
      href === '/impressum' ||
      href === '/datenschutz' ||
      href === '/agb'
    ) {
      if (window.location.pathname !== href || window.location.hash) {
        try {
          window.history.pushState(null, '', href);
        } catch {
          // Ignore history API restrictions
        }
      }
      setCurrentPath(href);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href.startsWith('#') || href.startsWith('/#')) {
      const hash = href.startsWith('/#') ? href.slice(1) : href;
      const targetId = hash.slice(1);
      const wasSubpage = normalizePath(window.location.pathname) !== '/';

      if (wasSubpage) {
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

    const wasSubpage = normalizePath(window.location.pathname) !== '/';
    if (wasSubpage || window.location.hash) {
      try {
        window.history.pushState(null, '', '/');
      } catch {
        // Ignore history API restrictions
      }
      setCurrentPath('/');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestTopic = useCallback((topic: string) => {
    setSupportTopic(topic);
    const el = document.getElementById('kundenservice');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const activeLegalDoc = getLegalDocFromPath(currentPath);

  return (
    <div className="min-h-screen bg-[#08080c] text-[#f4f3fb]">
      <Navbar
        currentPath={currentPath === '/downloads' ? '/downloads' : '/'}
        onNavigate={navigate}
      />
      <main>
        {currentPath === '/downloads' ? (
          <DownloadsPage onNavigateHome={() => navigate('/')} />
        ) : activeLegalDoc ? (
          <LegalPage activeDoc={activeLegalDoc} onNavigate={navigate} />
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
      <Footer onNavigate={navigate} />
    </div>
  );
}
