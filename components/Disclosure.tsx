
import React from 'react';
import { useSiteData } from '../context/SiteDataContext';

const Disclosure: React.FC = () => {
  const { siteData } = useSiteData();
  return (
    <div className="bg-orange-100 text-orange-800 text-center p-3 text-sm italic rounded-lg shadow-sm max-w-4xl mx-auto my-4">
      <p>{siteData.settings.disclosureText}</p>
    </div>
  );
};

export default Disclosure;
