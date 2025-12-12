
import React from 'react';
import Disclosure from '../components/Disclosure';
import SEO from '../components/SEO';
import { useSiteData } from '../context/SiteDataContext';
import CallToAction from '../components/CallToAction';

const Services: React.FC = () => {
  const { siteData } = useSiteData();
  const { services } = siteData.pageContent;
  const { services: seo } = siteData.seoData;
  const { primaryColor, accentColor, textColor } = siteData.settings.theme;

  return (
    <>
      <SEO
        title={seo?.title || siteData.seoData.defaultBlogPost.title}
        description={seo?.metaDescription || siteData.seoData.defaultBlogPost.metaDescription}
        keywords={seo?.keywords}
      />
      <div className="container mx-auto p-4 md:p-8 my-8" style={{ color: textColor }}>
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-8" style={{ color: primaryColor }}>
          Our Avast Troubleshooting Services
        </h1>
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 rounded-lg shadow-xl leading-relaxed">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: services?.mainContent || '<p>Content coming soon...</p>' }}
            style={{ '--tw-prose-headings': primaryColor, '--tw-prose-links': accentColor } as React.CSSProperties}
          />
        </div>
        <div className="text-center mt-10">
          <CallToAction />
        </div>
      </div>
      <Disclosure />
    </>
  );
};

export default Services;
