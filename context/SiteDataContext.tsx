
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SiteData } from '../types';
import { DEFAULT_SITE_SETTINGS, DEFAULT_PAGE_CONTENT, DEFAULT_BLOG_POSTS, DEFAULT_SEO_DATA } from '../constants';
import { saveSiteData, loadSiteData } from '../services/localStorageService';

interface SiteDataContextType {
  siteData: SiteData;
  updateSiteData: (newData: SiteData) => void;
  seedInitialData: () => void;
}

const SiteDataContext = createContext<SiteDataContextType | undefined>(undefined);

export const SiteDataProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [siteData, setSiteData] = useState<SiteData>(() => {
    const savedData = loadSiteData();
    if (savedData) {
      // Ensure all keys exist, fallback to defaults if missing (e.g., new default SEO fields)
      return {
        settings: { ...DEFAULT_SITE_SETTINGS, ...savedData.settings },
        pageContent: { ...DEFAULT_PAGE_CONTENT, ...savedData.pageContent },
        blogPosts: savedData.blogPosts || DEFAULT_BLOG_POSTS, // Only replace if null/undefined, allow empty array
        seoData: { ...DEFAULT_SEO_DATA, ...savedData.seoData },
      };
    }
    return {
      settings: DEFAULT_SITE_SETTINGS,
      pageContent: DEFAULT_PAGE_CONTENT,
      blogPosts: DEFAULT_BLOG_POSTS,
      seoData: DEFAULT_SEO_DATA,
    };
  });

  // Effect to apply theme colors to CSS custom properties
  useEffect(() => {
    const { theme } = siteData.settings;
    document.documentElement.style.setProperty('--color-primary', theme.primaryColor);
    document.documentElement.style.setProperty('--color-secondary', theme.secondaryColor);
    document.documentElement.style.setProperty('--color-accent', theme.accentColor);
    document.documentElement.style.setProperty('--color-background', theme.backgroundColor);
    document.documentElement.style.setProperty('--color-text', theme.textColor);
  }, [siteData.settings.theme]);

  const updateSiteData = useCallback((newData: SiteData) => {
    setSiteData(newData);
    saveSiteData(newData);
  }, []);

  const seedInitialData = useCallback(() => {
    const confirmed = window.confirm('This will reset all site content, settings, and blog posts to their initial default values. Are you sure you want to proceed?');
    if (confirmed) {
      const initialData: SiteData = {
        settings: DEFAULT_SITE_SETTINGS,
        pageContent: DEFAULT_PAGE_CONTENT,
        blogPosts: DEFAULT_BLOG_POSTS,
        seoData: DEFAULT_SEO_DATA,
      };
      setSiteData(initialData);
      saveSiteData(initialData);
      alert('Site data reset to initial defaults!');
    }
  }, []);

  return (
    <SiteDataContext.Provider value={{ siteData, updateSiteData, seedInitialData }}>
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = () => {
  const context = useContext(SiteDataContext);
  if (context === undefined) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return context;
};
