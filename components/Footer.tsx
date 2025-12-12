
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { NAV_LINKS } from '../constants';
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  const { siteData } = useSiteData();
  const { companyName, disclosureText, socialLinks, phoneNumber, phoneNumberDigits } = siteData.settings;
  const { primaryColor, secondaryColor, textColor, backgroundColor } = siteData.settings.theme;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 text-white shadow-inner" style={{ backgroundColor: secondaryColor, color: textColor === '#FFFFFF' ? '#FFFFFF' : '#E0E0E0' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ color: primaryColor }}>{companyName}</h3>
            <p className="text-sm mb-2">Your independent support for Avast issues.</p>
            <p className="text-sm">Call us: <a href={`tel:${phoneNumber}`} className="hover:underline">{phoneNumber}</a></p>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              {socialLinks.facebook && (
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white hover:text-primary transition-colors duration-200">
                  <FaFacebook size={24} />
                </a>
              )}
              {socialLinks.twitter && (
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-white hover:text-primary transition-colors duration-200">
                  <FaTwitter size={24} />
                </a>
              )}
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white hover:text-primary transition-colors duration-200">
                  <FaLinkedin size={24} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ color: primaryColor }}>Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className="text-sm hover:underline transition-colors duration-200"
                    style={{ color: textColor === '#FFFFFF' ? '#FFFFFF' : '#E0E0E0' }}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink
                  to={`/admin-${phoneNumberDigits}`}
                  className="text-sm hover:underline transition-colors duration-200"
                  style={{ color: textColor === '#FFFFFF' ? '#FFFFFF' : '#E0E0E0' }}
                >
                  Admin
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Disclosure */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4" style={{ color: primaryColor }}>Important Disclosure</h3>
            <p className="text-sm italic opacity-80 leading-relaxed">
              {disclosureText}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm opacity-75" style={{ borderColor: primaryColor }}>
          <p>&copy; {currentYear} {companyName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
