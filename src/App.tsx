/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { DICTIONARY } from './data/i18n';
import { Lang, NewsItem, RouteId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { NewsModal } from './components/NewsModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FacultiesPage } from './pages/FacultiesPage';
import { ApplicantsPage } from './pages/ApplicantsPage';
import { StudentsPage } from './pages/StudentsPage';
import { SciencePage } from './pages/SciencePage';
import { InternationalPage } from './pages/InternationalPage';
import { NewsPage } from './pages/NewsPage';
import { ContactsPage } from './pages/ContactsPage';

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'faculties',
  'applicants',
  'students',
  'science',
  'international',
  'news',
  'contacts',
];

function parseHashRoute(): RouteId {
  const raw = window.location.hash.replace(/^#/, '').trim() as RouteId;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());
  const [lang, setLang] = useState<Lang>('ru');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedInstituteId, setSelectedInstituteId] = useState<string | undefined>(
    undefined
  );
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  const dict = DICTIONARY[lang];

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: RouteId, instituteId?: string) => {
    if (instituteId) {
      setSelectedInstituteId(instituteId);
    }
    if (window.location.hash !== `#${nextRoute}`) {
      window.location.hash = `#${nextRoute}`;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <AboutPage dict={dict} onNavigate={navigate} />;
      case 'faculties':
        return (
          <FacultiesPage
            dict={dict}
            initialInstituteId={selectedInstituteId}
            onNavigate={navigate}
          />
        );
      case 'applicants':
        return <ApplicantsPage dict={dict} onNavigate={navigate} />;
      case 'students':
        return <StudentsPage dict={dict} onNavigate={navigate} />;
      case 'science':
        return <SciencePage dict={dict} onNavigate={navigate} />;
      case 'international':
        return <InternationalPage dict={dict} onNavigate={navigate} />;
      case 'news':
        return (
          <NewsPage
            dict={dict}
            lang={lang}
            onNavigate={navigate}
            onOpenNews={setActiveArticle}
          />
        );
      case 'contacts':
        return <ContactsPage dict={dict} onNavigate={navigate} />;
      case 'home':
      default:
        return (
          <HomePage
            dict={dict}
            lang={lang}
            onNavigate={navigate}
            onOpenNews={setActiveArticle}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F294A]">
      <Header
        dict={dict}
        currentRoute={route}
        lang={lang}
        onNavigate={navigate}
        onChangeLang={setLang}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer dict={dict} onNavigate={navigate} />

      <NewsModal
        article={activeArticle}
        lang={lang}
        closeLabel={dict.common.close}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}
