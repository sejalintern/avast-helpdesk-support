
import React from 'react';
import CallToAction from '../components/CallToAction';
import Disclosure from '../components/Disclosure';
import SEO from '../components/SEO';
import { useSiteData } from '../context/SiteDataContext';
import { FaShieldAlt, FaLightbulb, FaTools } from 'react-icons/fa';

const Home: React.FC = () => {
  const { siteData } = useSiteData();
  const { home } = siteData.pageContent;
  const { home: seo } = siteData.seoData;
  const { primaryColor, secondaryColor, accentColor, textColor } = siteData.settings.theme;

  const heroBgStyle = {
    backgroundImage: `url(https://picsum.photos/1600/900?random=1)`, // Customer care background
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <>
      <SEO
        title={seo?.title || siteData.seoData.defaultBlogPost.title}
        description={seo?.metaDescription || siteData.seoData.defaultBlogPost.metaDescription}
        keywords={seo?.keywords}
      />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[75vh] flex items-center justify-center text-center text-white" style={heroBgStyle}>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight shadow-text-md">
            {home?.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto shadow-text-sm">
            {home?.heroSubtitle}
          </p>
          <CallToAction />
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 bg-lightGray" style={{ backgroundColor: siteData.settings.theme.backgroundColor, color: textColor }}>
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: primaryColor }}>
            {home?.overviewTitle}
          </h2>
          <p className="text-lg leading-relaxed mb-12" style={{ color: textColor }}>
            {home?.overviewText}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 rounded-lg shadow-lg" style={{ backgroundColor: 'white' }}>
              <FaShieldAlt size={48} className="mb-4" style={{ color: accentColor }} />
              <h3 className="text-xl font-semibold mb-2" style={{ color: secondaryColor }}>Reliable Solutions</h3>
              <p className="text-gray-600 text-center">Expert fixes for all Avast antivirus challenges, from errors to performance issues.</p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg shadow-lg" style={{ backgroundColor: 'white' }}>
              <FaLightbulb size={48} className="mb-4" style={{ color: accentColor }} />
              <h3 className="text-xl font-semibold mb-2" style={{ color: secondaryColor }}>Independent Advice</h3>
              <p className="text-gray-600 text-center">Unbiased, user-centric support focused solely on resolving your Avast problems.</p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg shadow-lg" style={{ backgroundColor: 'white' }}>
              <FaTools size={48} className="mb-4" style={{ color: accentColor }} />
              <h3 className="text-xl font-semibold mb-2" style={{ color: secondaryColor }}>USA-Based Experts</h3>
              <p className="text-gray-600 text-center">Local technicians providing clear communication and effective troubleshooting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Outage and Common Errors Section */}
      <section className="py-16 px-4" style={{ backgroundColor: primaryColor, color: 'white' }}>
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {home?.outageSectionTitle}
          </h2>
          <p className="text-lg leading-relaxed mb-12">
            {home?.outageSectionText}
          </p>
          <CallToAction text={`Get Live Outage Help: ${siteData.settings.phoneNumber}`} className="mb-8" />
        </div>
      </section>

      {/* FAQ Section */}
      {home?.faq && home.faq.length > 0 && (
        <section className="py-16 px-4 bg-white" style={{ backgroundColor: siteData.settings.theme.backgroundColor, color: textColor }}>
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10" style={{ color: primaryColor }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {home.faq.map((item, index) => (
                <div key={index} className="border-b pb-4 last:border-b-0">
                  <h3 className="text-xl font-semibold mb-2" style={{ color: secondaryColor }}>{item.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {home?.testimonials && home.testimonials.length > 0 && (
        <section className="py-16 px-4 bg-lightGray" style={{ backgroundColor: siteData.settings.theme.backgroundColor, color: textColor }}>
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10" style={{ color: primaryColor }}>
              What Our Customers Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {home.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center text-center">
                  <p className="text-lg italic mb-4 text-gray-700">"{testimonial.text}"</p>
                  <p className="font-semibold text-secondary">- {testimonial.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Disclosure />
    </>
  );
};

export default Home;
