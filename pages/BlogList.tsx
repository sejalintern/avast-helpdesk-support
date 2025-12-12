
import React from 'react';
import { NavLink } from 'react-router-dom';
import Disclosure from '../components/Disclosure';
import SEO from '../components/SEO';
import { useSiteData } from '../context/SiteDataContext';
import CallToAction from '../components/CallToAction';

const BlogList: React.FC = () => {
  const { siteData } = useSiteData();
  const { blogPosts } = siteData;
  const { blog: seo } = siteData.seoData;
  const { primaryColor, accentColor, textColor, secondaryColor } = siteData.settings.theme;

  // Sort blog posts by date, most recent first
  const sortedBlogPosts = [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <SEO
        title={seo?.title || siteData.seoData.defaultBlogPost.title}
        description={seo?.metaDescription || siteData.seoData.defaultBlogPost.metaDescription}
        keywords={seo?.keywords}
      />
      <div className="container mx-auto p-4 md:p-8 my-8" style={{ color: textColor }}>
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12" style={{ color: primaryColor }}>
          Avast Troubleshooting Blog
        </h1>

        <div className="max-w-3xl mx-auto space-y-10">
          {sortedBlogPosts.length > 0 ? (
            sortedBlogPosts.map((post) => (
              <article key={post.id} className="bg-white p-6 md:p-8 rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <NavLink to={`/blog/${post.slug}`} className="block">
                  <h2 className="text-3xl font-bold mb-3 hover:underline" style={{ color: secondaryColor }}>
                    {post.title}
                  </h2>
                </NavLink>
                <p className="text-sm text-gray-500 mb-4">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-lg leading-relaxed mb-6 text-gray-700">
                  {post.excerpt}
                </p>
                <NavLink
                  to={`/blog/${post.slug}`}
                  className="inline-block px-5 py-2 rounded-full font-semibold text-white transition-colors duration-200 hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  Read More
                </NavLink>
              </article>
            ))
          ) : (
            <p className="text-center text-xl text-gray-600">No blog posts found.</p>
          )}
        </div>

        <div className="text-center mt-12">
          <CallToAction />
        </div>
      </div>
      <Disclosure />
    </>
  );
};

export default BlogList;
