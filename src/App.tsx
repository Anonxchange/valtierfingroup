import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { BusinessBankingPage } from './pages/BusinessBankingPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LoansPage } from './pages/LoansPage';
import { PersonalBankingPage } from './pages/PersonalBankingPage';
import {
  getPageFromLocation,
  PAGE_HASH,
  PAGE_TITLES,
  PageId,
} from './types/routes';

export default function App() {
  const [page, setPage] = useState<PageId>(() => getPageFromLocation());
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('valtier_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [language, setLanguage] = useState<string>('en');
  const [notice, setNotice] = useState<string | null>(null);

  const navigateTo = useCallback((next: PageId) => {
    setNotice(null);
    setPage(next);
    const targetHash = PAGE_HASH[next];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUnavailableRoute = useCallback((label: string, path: string) => {
    setNotice(`"${label}" (${path}) is not included in the connected local pages yet.`);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[page];
  }, [page]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    try {
      localStorage.setItem('valtier_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromLocation());
      setNotice(null);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <div
      className={`font-sans bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100${
        page === 'home' ? '' : ' min-h-screen'
      }`}
    >
      <Navbar
        activePage={page}
        isDark={isDark}
        language={language}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onLanguageChange={setLanguage}
        onNavigate={navigateTo}
        onUnavailableRoute={handleUnavailableRoute}
      />

      {page === 'home' && (
        <HomePage onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}
      {page === 'about' && (
        <AboutPage onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}
      {page === 'personal' && (
        <PersonalBankingPage onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}
      {page === 'alerts' && (
        <BusinessBankingPage onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}
      {page === 'loans' && (
        <LoansPage onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}
      {page === 'contact' && (
        <ContactPage onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}

      {page === 'home' && (
        <Footer onNavigate={navigateTo} onUnavailableRoute={handleUnavailableRoute} />
      )}

      {notice && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-sm text-gray-800 dark:text-gray-100 shadow-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="leading-snug">{notice}</p>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 text-xs font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              aria-label="Dismiss notice"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
