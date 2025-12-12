
import React, { useState } from 'react';
import Disclosure from '../components/Disclosure';
import SEO from '../components/SEO';
import { useSiteData } from '../context/SiteDataContext';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact: React.FC = () => {
  const { siteData } = useSiteData();
  const { contact } = siteData.pageContent;
  const { contact: seo } = siteData.seoData;
  const { primaryColor, accentColor, textColor, secondaryColor } = siteData.settings.theme;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a client-side only form. In a real application, you would send this data to a backend.
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <SEO
        title={seo?.title || siteData.seoData.defaultBlogPost.title}
        description={seo?.metaDescription || siteData.seoData.defaultBlogPost.metaDescription}
        keywords={seo?.keywords}
      />
      <div className="container mx-auto p-4 md:p-8 my-8" style={{ color: textColor }}>
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-8" style={{ color: primaryColor }}>
          Contact Avast HelpDesk Support
        </h1>
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 rounded-lg shadow-xl leading-relaxed">
          <div
            className="prose prose-lg max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: contact?.mainContent || '<p>Content coming soon...</p>' }}
            style={{ '--tw-prose-headings': primaryColor, '--tw-prose-links': accentColor } as React.CSSProperties}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Contact Info */}
            <div className="flex flex-col space-y-4">
              <h2 className="text-2xl font-semibold mb-3" style={{ color: secondaryColor }}>Our Contact Details</h2>
              <div className="flex items-center text-lg">
                <FaPhoneAlt className="mr-3" style={{ color: accentColor }} />
                <a href={`tel:${siteData.settings.phoneNumber}`} className="hover:underline" style={{ color: textColor }}>
                  {siteData.settings.phoneNumber}
                </a>
              </div>
              <div className="flex items-center text-lg">
                <FaEnvelope className="mr-3" style={{ color: accentColor }} />
                <a href="mailto:support@avasthelpdesksupport.com" className="hover:underline" style={{ color: textColor }}>
                  support@avasthelpdesksupport.com
                </a>
              </div>
              <div className="flex items-center text-lg">
                <FaMapMarkerAlt className="mr-3" style={{ color: accentColor }} />
                <span style={{ color: textColor }}>USA (Independent Service)</span>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium" style={{ color: secondaryColor }}>Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium" style={{ color: secondaryColor }}>Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium" style={{ color: secondaryColor }}>Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium" style={{ color: secondaryColor }}>Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-2 rounded-md shadow-sm text-white font-medium hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                  style={{ backgroundColor: accentColor }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Disclosure />
    </>
  );
};

export default Contact;
