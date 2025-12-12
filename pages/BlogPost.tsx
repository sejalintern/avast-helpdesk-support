
import React from 'react';
import { useParams } from 'react-router-dom';
import Disclosure from '../components/Disclosure';
import SEO from '../components/SEO';
import { useSiteData } from '../context/SiteDataContext';
import CallToAction from '../components/CallToAction';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { siteData } = useSiteData();
  const { blogPosts } = siteData;
  const { primaryColor, accentColor, textColor, secondaryColor } = siteData.settings.theme;

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container mx-auto p-8 my-8 text-center" style={{ color: textColor }}>
        <h1 className="text-4xl font-extrabold mb-4" style={{ color: primaryColor }}>Post Not Found</h1>
        <p className="text-lg">The blog post you are looking for does not exist.</p>
      </div>
    );
  }

  const postSEO = post.seo || siteData.seoData.defaultBlogPost;

  return (
    <>
      <SEO
        title={postSEO.title}
        description={postSEO.metaDescription}
        keywords={postSEO.keywords}
      />
      <div className="container mx-auto p-4 md:p-8 my-8" style={{ color: textColor }}>
        <article className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-lg shadow-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center" style={{ color: primaryColor }}>
            {post.title}
          </h1>
          <p className="text-sm text-gray-500 text-center mb-8">
            Published on {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div
            className="prose prose-lg max-w-none mx-auto leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              '--tw-prose-headings': primaryColor,
              '--tw-prose-links': accentColor,
              '--tw-prose-p': textColor,
              '--tw-prose-blockquote': textColor,
              '--tw-prose-code': textColor,
              '--tw-prose-pre-bg': '#E5E7EB', // Tailwind gray-200
              '--tw-prose-strong': secondaryColor,
            } as React.CSSProperties}
          />
        </article>
        <div className="text-center mt-12">
          <CallToAction />
        </div>
      </div>
      <Disclosure />
    </>
  );
};

export default BlogPost;
