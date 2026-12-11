export type PageId = 'home' | 'about' | 'personal' | 'alerts' | 'loans' | 'contact';

export interface PageNavigateProps {
  onNavigate: (page: PageId) => void;
  onUnavailableRoute: (label: string, path: string) => void;
}

export const PAGE_HASH: Record<PageId, string> = {
  home: '#/',
  about: '#/about',
  personal: '#/chart',
  alerts: '#/alerts',
  loans: '#/send-money',
  contact: '#/contact',
};

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'Valtier Financial Group',
  about: 'Valtier Financial Group | About',
  personal: 'Valtier Financial Group | Personal Banking',
  alerts: 'Valtier Financial Group | Business Banking',
  loans: 'Valtier Financial Group | Loans & Credit',
  contact: 'Valtier Financial Group | Contact',
};

export function mapPathToPage(pathname: string): PageId | null {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (normalized === '/') return 'home';
  if (normalized === '/about') return 'about';
  if (normalized === '/chart' || normalized === '/personal') return 'personal';
  if (normalized === '/alerts' || normalized === '/business') return 'alerts';
  if (normalized === '/send-money' || normalized === '/loans') return 'loans';
  if (normalized === '/contact') return 'contact';
  return null;
}

export function getPageFromLocation(): PageId {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) {
    const mapped = mapPathToPage(hash);
    if (mapped) return mapped;
  }
  return mapPathToPage(window.location.pathname) ?? 'home';
}
