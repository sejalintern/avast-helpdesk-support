
import { SiteData } from '../types';

const SITE_DATA_KEY = 'avastHelpDeskSiteData';

export const saveSiteData = (data: SiteData): void => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(SITE_DATA_KEY, serializedData);
  } catch (error) {
    console.error('Error saving site data to localStorage:', error);
  }
};

export const loadSiteData = (): SiteData | null => {
  try {
    const serializedData = localStorage.getItem(SITE_DATA_KEY);
    if (serializedData === null) {
      return null;
    }
    return JSON.parse(serializedData);
  } catch (error) {
    console.error('Error loading site data from localStorage:', error);
    return null;
  }
};
