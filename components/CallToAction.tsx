
import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { FaPhoneAlt } from 'react-icons/fa';

interface CallToActionProps {
  text?: string;
  className?: string;
}

const CallToAction: React.FC<CallToActionProps> = ({ text, className }) => {
  const { siteData } = useSiteData();
  const { phoneNumber } = siteData.settings;
  const { accentColor, textColor } = siteData.settings.theme;

  const defaultText = text || `Call for Live Help: ${phoneNumber}`;

  return (
    <a
      href={`tel:${phoneNumber}`}
      className={`
        inline-flex items-center justify-center
        px-6 py-3 rounded-full shadow-lg
        font-bold text-lg text-white
        transition-all duration-300 ease-in-out
        hover:scale-105 hover:shadow-xl
        focus:outline-none focus:ring-4 focus:ring-opacity-75
        ${className || ''}
      `}
      style={{ backgroundColor: accentColor, color: textColor === '#FFFFFF' ? '#000000' : '#FFFFFF' }}
    >
      <FaPhoneAlt className="mr-3" />
      <span>{defaultText}</span>
    </a>
  );
};

export default CallToAction;
