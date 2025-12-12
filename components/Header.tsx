
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { NAV_LINKS } from '../constants';
import { FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const { siteData } = useSiteData();
  const { companyName, phoneNumber } = siteData.settings;
  const { primaryColor, accentColor, textColor } = siteData.settings.theme;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2 px-3 rounded-md text-base font-medium transition-colors duration-200 ${
      isActive ? 'bg-primary text-white' : `text-${textColor} hover:bg-lightGray`
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-3 px-4 text-center text-lg font-medium transition-colors duration-200 ${
      isActive ? 'bg-primary text-white' : `text-${textColor} hover:bg-lightGray`
    }`;

  return (
    <header className="shadow-md relative z-50" style={{ backgroundColor: siteData.settings.theme.backgroundColor, color: textColor }}>
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <NavLink to="/" className="text-xl md:text-2xl font-bold tracking-tight" style={{ color: primaryColor }}>
          {companyName}
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-4 lg:space-x-6 items-center">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={linkClass}
              style={{
                color: textColor,
                '--tw-bg-opacity': link.name === 'Home' ? '1' : '0', // Ensures primary bg for active Home
              } as React.CSSProperties} // Cast to bypass TS error for CSS variables
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
          <a
            href={`tel:${phoneNumber}`}
            className="ml-4 px-5 py-2 rounded-full font-bold text-white flex items-center shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-75"
            style={{ backgroundColor: accentColor }}
          >
            <FaPhoneAlt className="mr-2" />
            Call Now!
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <a
            href={`tel:${phoneNumber}`}
            className="mr-3 px-3 py-1 rounded-full text-sm font-bold text-white flex items-center shadow-md transition-all duration-300 ease-in-out hover:scale-105"
            style={{ backgroundColor: accentColor }}
          >
            <FaPhoneAlt className="mr-1" /> Call
          </a>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-md text-darkGray hover:bg-lightGray focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg pb-4 transition-transform transform origin-top animate-fade-in-down" style={{ backgroundColor: siteData.settings.theme.backgroundColor }}>
          <nav className="flex flex-col items-center">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={mobileLinkClass}
                style={{ color: textColor }}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
