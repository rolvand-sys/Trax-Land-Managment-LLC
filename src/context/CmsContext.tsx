import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { defaultSiteCms } from '../data/defaultCms';
import type { SiteCmsData } from '../types/cms';

interface CmsContextValue {
  cms: SiteCmsData;
  loading: boolean;
  refreshCms: () => Promise<void>;
  setCmsLocal: (next: SiteCmsData) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function applyThemeCssVariables(cms: SiteCmsData): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--cv-primary', cms.theme.primaryColor || '#788535');
  root.style.setProperty('--cv-primary-dark', cms.theme.primaryDarkColor || '#596424');
  root.style.setProperty('--cv-primary-ink', cms.theme.primaryDarkColor || '#434C1A');
  root.style.setProperty('--cv-accent', cms.theme.accentColor || '#C8B994');
  root.style.setProperty('--cv-light-green', cms.theme.lightGreenColor || '#C6D18B');
  root.style.setProperty('--cv-dark-surface', cms.theme.darkSurfaceColor || '#221E15');
  root.style.setProperty('--cv-dark-card', cms.theme.darkCardColor || '#2E291D');
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [cms, setCms] = useState<SiteCmsData>(defaultSiteCms);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshCms = useCallback(async () => {
    if (
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('.github.io')
    ) {
      setCms(defaultSiteCms);
      applyThemeCssVariables(defaultSiteCms);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/cms', { cache: 'no-store' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) return;
      const data = (await res.json()) as { cms?: SiteCmsData };
      if (data.cms && data.cms.business) {
        setCms(data.cms);
        applyThemeCssVariables(data.cms);
      }
    } catch {
      // Keep fallback default CMS when running standalone static preview
    } finally {
      setLoading(false);
    }
  }, []);

  const setCmsLocal = useCallback((next: SiteCmsData) => {
    setCms(next);
    applyThemeCssVariables(next);
  }, []);

  useEffect(() => {
    applyThemeCssVariables(defaultSiteCms);
    void refreshCms();

    const onUpdated = () => {
      void refreshCms();
    };
    window.addEventListener('clearview:cms-updated', onUpdated);
    return () => {
      window.removeEventListener('clearview:cms-updated', onUpdated);
    };
  }, [refreshCms]);

  return (
    <CmsContext.Provider value={{ cms, loading, refreshCms, setCmsLocal }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside LanguageProvider / CmsProvider');
  }
  return ctx;
}
