import { createContext, useContext, useCallback } from 'react';

const RouterContext = createContext(null);

const SECTION_IDS = {
  work: 'showcase',
  services: 'services',
  studio: 'studio',
  lab: 'lab',
  insights: 'insights',
  careers: 'careers',
  contact: 'contact',
};

export function RouterProvider({ children }) {
  const navigate = useCallback((page) => {
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = SECTION_IDS[page];
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <RouterContext.Provider value={{ navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}
