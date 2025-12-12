
import React, { useState, useEffect, useCallback } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { BlogPost, PageContent, SiteSettings, SEOData, ThemeSettings } from '../types';
import { PHONE_NUMBER_DIGITS } from '../constants';
import { NavLink, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid'; // For unique IDs
import { generateContent } from '../services/geminiService'; // For potential AI assistance

// Helper to convert string to slug
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

const AdminDashboard: React.FC = () => {
  const { siteData, updateSiteData, seedInitialData } = useSiteData();
  const navigate = useNavigate();

  const [currentSettings, setCurrentSettings] = useState<SiteSettings>(siteData.settings);
  const [currentPageContent, setCurrentPageContent] = useState<Record<string, PageContent>>(siteData.pageContent);
  const [currentBlogPosts, setCurrentBlogPosts] = useState<BlogPost[]>(siteData.blogPosts);
  const [currentSEOData, setCurrentSEOData] = useState<Record<string, SEOData>>(siteData.seoData);
  const [editingBlogPostId, setEditingBlogPostId] = useState<string | null>(null);
  const [blogPostForm, setBlogPostForm] = useState<Partial<BlogPost>>({});
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  useEffect(() => {
    setCurrentSettings(siteData.settings);
    setCurrentPageContent(siteData.pageContent);
    setCurrentBlogPosts(siteData.blogPosts);
    setCurrentSEOData(siteData.seoData);
  }, [siteData]);

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setCurrentSettings((prev) => ({
        ...prev,
        [parent]: {
          ...(prev as any)[parent],
          [child]: value,
        },
      }));
    } else {
      setCurrentSettings((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleThemeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentSettings((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        [name]: value,
      },
    }));
  };

  const handlePageContentChange = (page: string, field: string, value: string) => {
    setCurrentPageContent((prev) => ({
      ...prev,
      [page]: {
        ...prev[page],
        [field]: value,
      },
    }));
  };

  const handleFAQChange = (page: string, index: number, field: 'question' | 'answer', value: string) => {
    const pageData = currentPageContent[page];
    const newFAQ = [...(pageData.faq || [])];
    newFAQ[index] = { ...newFAQ[index], [field]: value };
    handlePageContentChange(page, 'faq', newFAQ as any); // Type assertion, as it's an array
  };

  const handleAddFAQ = (page: string) => {
    const pageData = currentPageContent[page];
    const newFAQ = [...(pageData.faq || []), { question: '', answer: '' }];
    handlePageContentChange(page, 'faq', newFAQ as any);
  };

  const handleRemoveFAQ = (page: string, index: number) => {
    const pageData = currentPageContent[page];
    const newFAQ = (pageData.faq || []).filter((_, i) => i !== index);
    handlePageContentChange(page, 'faq', newFAQ as any);
  };

  const handleTestimonialChange = (page: string, index: number, field: 'author' | 'text', value: string) => {
    const pageData = currentPageContent[page];
    const newTestimonials = [...(pageData.testimonials || [])];
    newTestimonials[index] = { ...newTestimonials[index], [field]: value };
    handlePageContentChange(page, 'testimonials', newTestimonials as any);
  };

  const handleAddTestimonial = (page: string) => {
    const pageData = currentPageContent[page];
    const newTestimonials = [...(pageData.testimonials || []), { author: '', text: '' }];
    handlePageContentChange(page, 'testimonials', newTestimonials as any);
  };

  const handleRemoveTestimonial = (page: string, index: number) => {
    const pageData = currentPageContent[page];
    const newTestimonials = (pageData.testimonials || []).filter((_, i) => i !== index);
    handlePageContentChange(page, 'testimonials', newTestimonials as any);
  };

  const handleSEOChange = (page: string, field: keyof SEOData, value: string) => {
    setCurrentSEOData((prev) => ({
      ...prev,
      [page]: {
        ...prev[page],
        [field]: value,
      },
    }));
  };

  const handleBlogPostFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBlogPostForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewBlogPost = () => {
    setEditingBlogPostId(null);
    setBlogPostForm({
      id: uuidv4(),
      title: '',
      slug: '',
      date: new Date().toISOString().split('T')[0],
      excerpt: '',
      content: '',
      seo: { title: '', metaDescription: '', keywords: '' },
    });
  };

  const handleEditBlogPost = (id: string) => {
    const postToEdit = currentBlogPosts.find((p) => p.id === id);
    if (postToEdit) {
      setEditingBlogPostId(id);
      setBlogPostForm(postToEdit);
    }
  };

  const handleDeleteBlogPost = (id: string) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      setCurrentBlogPosts((prev) => prev.filter((post) => post.id !== id));
      setEditingBlogPostId(null);
      setBlogPostForm({});
    }
  };

  const handleSaveBlogPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogPostForm.title || !blogPostForm.content) {
      alert('Title and Content are required for blog posts.');
      return;
    }

    const newSlug = slugify(blogPostForm.title || '') + `-${PHONE_NUMBER_DIGITS}`;
    const postToSave: BlogPost = {
      ...blogPostForm,
      id: blogPostForm.id || uuidv4(),
      slug: newSlug,
      date: blogPostForm.date || new Date().toISOString().split('T')[0],
      title: blogPostForm.title!,
      excerpt: blogPostForm.excerpt || blogPostForm.content?.substring(0, 150) + '...' || '',
      content: blogPostForm.content!,
      seo: {
        title: blogPostForm.seo?.title || blogPostForm.title!,
        metaDescription: blogPostForm.seo?.metaDescription || blogPostForm.excerpt || blogPostForm.content?.substring(0, 160) + '...' || '',
        keywords: blogPostForm.seo?.keywords || `${blogPostForm.title}, Avast support`,
      },
    } as BlogPost; // Cast as BlogPost to satisfy type checker

    if (editingBlogPostId) {
      setCurrentBlogPosts((prev) => prev.map((post) => (post.id === editingBlogPostId ? postToSave : post)));
    } else {
      setCurrentBlogPosts((prev) => [...prev, postToSave]);
    }
    setEditingBlogPostId(null);
    setBlogPostForm({});
    alert('Blog post saved!');
  };

  const handleGenerateBlogIdea = async () => {
    setAiLoading(true);
    try {
      const prompt = `Generate a blog post idea (title, excerpt, content outline, and SEO details including keywords) about a common Avast issue for an independent support provider. Focus on issues like "Avast not working", "Avast outage today", or "Avast antivirus causing problems". The content should be informative and encourage users to call ${siteData.settings.phoneNumber}. Provide the output in a JSON format matching the BlogPost interface (without the 'id' and 'date' field).
      Example JSON structure:
      {
        "title": "Example Title",
        "excerpt": "Short summary...",
        "content": "<p>Full HTML content...</p>",
        "seo": {
          "title": "SEO Title",
          "metaDescription": "SEO Meta Description",
          "keywords": "keyword1, keyword2"
        }
      }`;

      const response = await generateContent({
        model: "gemini-2.5-flash",
        contents: { parts: [{ text: prompt }] },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              excerpt: { type: "STRING" },
              content: { type: "STRING" },
              seo: {
                type: "OBJECT",
                properties: {
                  title: { type: "STRING" },
                  metaDescription: { type: "STRING" },
                  keywords: { type: "STRING" },
                },
              },
            },
          },
        },
      });

      if (response && response.text) {
        const generatedPost = JSON.parse(response.text.trim());
        setBlogPostForm((prev) => ({
          ...prev,
          title: generatedPost.title,
          excerpt: generatedPost.excerpt,
          content: generatedPost.content,
          seo: generatedPost.seo,
          date: new Date().toISOString().split('T')[0],
        }));
        alert('Blog post idea generated!');
      } else {
        alert('Failed to generate blog post idea.');
      }
    } catch (error) {
      console.error('AI generation error:', error);
      alert('Error generating blog post idea. Check console for details.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveChanges = useCallback(() => {
    updateSiteData({
      settings: currentSettings,
      pageContent: currentPageContent,
      blogPosts: currentBlogPosts,
      seoData: currentSEOData,
    });
    alert('All changes saved!');
  }, [currentSettings, currentPageContent, currentBlogPosts, currentSEOData, updateSiteData]);

  // Apply theme dynamically to HTML body
  useEffect(() => {
    const { theme } = siteData.settings;
    document.documentElement.style.setProperty('--color-primary', theme.primaryColor);
    document.documentElement.style.setProperty('--color-secondary', theme.secondaryColor);
    document.documentElement.style.setProperty('--color-accent', theme.accentColor);
    document.documentElement.style.setProperty('--color-background', theme.backgroundColor);
    document.documentElement.style.setProperty('--color-text', theme.textColor);
  }, [siteData.settings.theme]);


  return (
    <div className="container mx-auto p-4 md:p-8 my-8 bg-white shadow-xl rounded-lg" style={{ color: siteData.settings.theme.textColor }}>
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10" style={{ color: siteData.settings.theme.primaryColor }}>
        Admin Dashboard
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 space-y-4 md:space-y-0">
        <button
          onClick={handleSaveChanges}
          className="px-6 py-3 bg-primary text-white rounded-lg shadow-md hover:bg-opacity-90 transition-colors duration-200 text-lg font-semibold w-full md:w-auto"
          style={{ backgroundColor: siteData.settings.theme.primaryColor }}
        >
          Save All Changes
        </button>
        <button
          onClick={seedInitialData}
          className="px-6 py-3 bg-secondary text-white rounded-lg shadow-md hover:bg-opacity-90 transition-colors duration-200 text-lg font-semibold w-full md:w-auto"
          style={{ backgroundColor: siteData.settings.theme.secondaryColor }}
        >
          Seed Initial Data (Reset)
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-gray-500 text-white rounded-lg shadow-md hover:bg-gray-600 transition-colors duration-200 text-lg font-semibold w-full md:w-auto"
        >
          View Live Site
        </button>
      </div>

      {/* Site Settings */}
      <section className="mb-12 border-b pb-8">
        <h2 className="text-3xl font-bold mb-6" style={{ color: siteData.settings.theme.secondaryColor }}>Site Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="form-group">
            <label htmlFor="companyName" className="block text-sm font-medium">Company Name</label>
            <input type="text" id="companyName" name="companyName" value={currentSettings.companyName} onChange={handleSettingsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div className="form-group">
            <label htmlFor="phoneNumber" className="block text-sm font-medium">Phone Number</label>
            <input type="text" id="phoneNumber" name="phoneNumber" value={currentSettings.phoneNumber} onChange={handleSettingsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div className="form-group col-span-1 md:col-span-2">
            <label htmlFor="disclosureText" className="block text-sm font-medium">Disclosure Text</label>
            <textarea id="disclosureText" name="disclosureText" value={currentSettings.disclosureText} onChange={handleSettingsChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="socialLinks.facebook" className="block text-sm font-medium">Facebook URL</label>
            <input type="text" id="socialLinks.facebook" name="socialLinks.facebook" value={currentSettings.socialLinks.facebook} onChange={handleSettingsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div className="form-group">
            <label htmlFor="socialLinks.twitter" className="block text-sm font-medium">Twitter URL</label>
            <input type="text" id="socialLinks.twitter" name="socialLinks.twitter" value={currentSettings.socialLinks.twitter} onChange={handleSettingsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
          <div className="form-group">
            <label htmlFor="socialLinks.linkedin" className="block text-sm font-medium">LinkedIn URL</label>
            <input type="text" id="socialLinks.linkedin" name="socialLinks.linkedin" value={currentSettings.socialLinks.linkedin} onChange={handleSettingsChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
          </div>
        </div>
      </section>

      {/* Theme Settings */}
      <section className="mb-12 border-b pb-8">
        <h2 className="text-3xl font-bold mb-6" style={{ color: siteData.settings.theme.secondaryColor }}>Theme Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.keys(currentSettings.theme).map((key) => (
            <div className="form-group" key={key}>
              <label htmlFor={`theme.${key}`} className="block text-sm font-medium capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()} Color
              </label>
              <input type="color" id={`theme.${key}`} name={key} value={(currentSettings.theme as any)[key]} onChange={handleThemeChange} className="mt-1 block w-full h-10 border border-gray-300 rounded-md shadow-sm p-1" />
              <input type="text" name={key} value={(currentSettings.theme as any)[key]} onChange={handleThemeChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm" />
            </div>
          ))}
        </div>
      </section>

      {/* SEO Settings */}
      <section className="mb-12 border-b pb-8">
        <h2 className="text-3xl font-bold mb-6" style={{ color: siteData.settings.theme.secondaryColor }}>SEO Settings</h2>
        {Object.keys(currentSEOData).map((page) => (
          <div key={page} className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-4 capitalize" style={{ color: siteData.settings.theme.accentColor }}>{page.replace(/([A-Z])/g, ' $1').trim()} Page SEO</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="form-group">
                <label htmlFor={`${page}-seo-title`} className="block text-sm font-medium">Title</label>
                <input type="text" id={`${page}-seo-title`} value={currentSEOData[page]?.title || ''} onChange={(e) => handleSEOChange(page, 'title', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div className="form-group">
                <label htmlFor={`${page}-seo-description`} className="block text-sm font-medium">Meta Description</label>
                <textarea id={`${page}-seo-description`} value={currentSEOData[page]?.metaDescription || ''} onChange={(e) => handleSEOChange(page, 'metaDescription', e.target.value)} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
              </div>
              <div className="form-group">
                <label htmlFor={`${page}-seo-keywords`} className="block text-sm font-medium">Keywords (comma-separated)</label>
                <input type="text" id={`${page}-seo-keywords`} value={currentSEOData[page]?.keywords || ''} onChange={(e) => handleSEOChange(page, 'keywords', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Page Content Editor */}
      <section className="mb-12 border-b pb-8">
        <h2 className="text-3xl font-bold mb-6" style={{ color: siteData.settings.theme.secondaryColor }}>Page Content Editor</h2>

        {/* Home Page Content */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h3 className="text-xl font-semibold mb-4" style={{ color: siteData.settings.theme.accentColor }}>Home Page</h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="form-group">
              <label htmlFor="home-heroTitle" className="block text-sm font-medium">Hero Title</label>
              <input type="text" id="home-heroTitle" value={currentPageContent.home?.heroTitle || ''} onChange={(e) => handlePageContentChange('home', 'heroTitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div className="form-group">
              <label htmlFor="home-heroSubtitle" className="block text-sm font-medium">Hero Subtitle</label>
              <textarea id="home-heroSubtitle" value={currentPageContent.home?.heroSubtitle || ''} onChange={(e) => handlePageContentChange('home', 'heroSubtitle', e.target.value)} rows={2} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="home-overviewTitle" className="block text-sm font-medium">Overview Title</label>
              <input type="text" id="home-overviewTitle" value={currentPageContent.home?.overviewTitle || ''} onChange={(e) => handlePageContentChange('home', 'overviewTitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div className="form-group">
              <label htmlFor="home-overviewText" className="block text-sm font-medium">Overview Text</label>
              <textarea id="home-overviewText" value={currentPageContent.home?.overviewText || ''} onChange={(e) => handlePageContentChange('home', 'overviewText', e.target.value)} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="home-outageSectionTitle" className="block text-sm font-medium">Outage Section Title</label>
              <input type="text" id="home-outageSectionTitle" value={currentPageContent.home?.outageSectionTitle || ''} onChange={(e) => handlePageContentChange('home', 'outageSectionTitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
            </div>
            <div className="form-group">
              <label htmlFor="home-outageSectionText" className="block text-sm font-medium">Outage Section Text</label>
              <textarea id="home-outageSectionText" value={currentPageContent.home?.outageSectionText || ''} onChange={(e) => handlePageContentChange('home', 'outageSectionText', e.target.value)} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
            </div>

            {/* Home Page FAQ */}
            <h4 className="text-lg font-semibold mt-4">FAQ</h4>
            {(currentPageContent.home?.faq || []).map((faq, index) => (
              <div key={index} className="flex flex-col gap-2 p-2 border border-gray-200 rounded-md bg-white">
                <input type="text" placeholder="Question" value={faq.question} onChange={(e) => handleFAQChange('home', index, 'question', e.target.value)} className="block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                <textarea placeholder="Answer" value={faq.answer} onChange={(e) => handleFAQChange('home', index, 'answer', e.target.value)} rows={2} className="block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
                <button type="button" onClick={() => handleRemoveFAQ('home', index)} className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600">Remove FAQ</button>
              </div>
            ))}
            <button type="button" onClick={() => handleAddFAQ('home')} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Add FAQ</button>

            {/* Home Page Testimonials */}
            <h4 className="text-lg font-semibold mt-4">Testimonials</h4>
            {(currentPageContent.home?.testimonials || []).map((testimonial, index) => (
              <div key={index} className="flex flex-col gap-2 p-2 border border-gray-200 rounded-md bg-white">
                <input type="text" placeholder="Author" value={testimonial.author} onChange={(e) => handleTestimonialChange('home', index, 'author', e.target.value)} className="block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                <textarea placeholder="Text" value={testimonial.text} onChange={(e) => handleTestimonialChange('home', index, 'text', e.target.value)} rows={2} className="block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
                <button type="button" onClick={() => handleRemoveTestimonial('home', index)} className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600">Remove Testimonial</button>
              </div>
            ))}
            <button type="button" onClick={() => handleAddTestimonial('home')} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Add Testimonial</button>
          </div>
        </div>

        {/* About Page Content */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h3 className="text-xl font-semibold mb-4" style={{ color: siteData.settings.theme.accentColor }}>About Page</h3>
          <div className="form-group">
            <label htmlFor="about-mainContent" className="block text-sm font-medium">Main Content (HTML accepted)</label>
            <textarea id="about-mainContent" value={currentPageContent.about?.mainContent || ''} onChange={(e) => handlePageContentChange('about', 'mainContent', e.target.value)} rows={8} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
          </div>
        </div>

        {/* Services Page Content */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h3 className="text-xl font-semibold mb-4" style={{ color: siteData.settings.theme.accentColor }}>Services Page</h3>
          <div className="form-group">
            <label htmlFor="services-mainContent" className="block text-sm font-medium">Main Content (HTML accepted)</label>
            <textarea id="services-mainContent" value={currentPageContent.services?.mainContent || ''} onChange={(e) => handlePageContentChange('services', 'mainContent', e.target.value)} rows={8} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
          </div>
        </div>

        {/* Contact Page Content */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h3 className="text-xl font-semibold mb-4" style={{ color: siteData.settings.theme.accentColor }}>Contact Page</h3>
          <div className="form-group">
            <label htmlFor="contact-mainContent" className="block text-sm font-medium">Main Content (HTML accepted)</label>
            <textarea id="contact-mainContent" value={currentPageContent.contact?.mainContent || ''} onChange={(e) => handlePageContentChange('contact', 'mainContent', e.target.value)} rows={8} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
          </div>
        </div>
      </section>


      {/* Blog Post Manager */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6" style={{ color: siteData.settings.theme.secondaryColor }}>Blog Post Manager</h2>

        <div className="mb-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
          <button
            onClick={handleNewBlogPost}
            className="px-5 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition-colors duration-200 w-full md:w-auto"
          >
            Add New Blog Post
          </button>
          <button
            onClick={handleGenerateBlogIdea}
            className="px-5 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition-colors duration-200 w-full md:w-auto disabled:opacity-50"
            disabled={aiLoading}
          >
            {aiLoading ? 'Generating...' : 'Generate Blog Idea (AI)'}
          </button>
        </div>

        {editingBlogPostId !== null || blogPostForm.title !== '' ? (
          <form onSubmit={handleSaveBlogPost} className="mb-8 p-6 border border-gray-200 rounded-lg bg-gray-50 shadow-md">
            <h3 className="text-2xl font-semibold mb-4" style={{ color: siteData.settings.theme.accentColor }}>
              {editingBlogPostId ? 'Edit Blog Post' : 'New Blog Post'}
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="form-group">
                <label htmlFor="blog-title" className="block text-sm font-medium">Title</label>
                <input type="text" id="blog-title" name="title" value={blogPostForm.title || ''} onChange={handleBlogPostFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div className="form-group">
                <label htmlFor="blog-date" className="block text-sm font-medium">Date (YYYY-MM-DD)</label>
                <input type="date" id="blog-date" name="date" value={blogPostForm.date || ''} onChange={handleBlogPostFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div className="form-group">
                <label htmlFor="blog-excerpt" className="block text-sm font-medium">Excerpt</label>
                <textarea id="blog-excerpt" name="excerpt" value={blogPostForm.excerpt || ''} onChange={handleBlogPostFormChange} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="blog-content" className="block text-sm font-medium">Content (HTML accepted)</label>
                <textarea id="blog-content" name="content" value={blogPostForm.content || ''} onChange={handleBlogPostFormChange} rows={10} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
              </div>
              <h4 className="text-lg font-semibold mt-4">SEO for Blog Post</h4>
              <div className="form-group">
                <label htmlFor="blog-seo-title" className="block text-sm font-medium">SEO Title</label>
                <input type="text" id="blog-seo-title" name="seo.title" value={blogPostForm.seo?.title || ''} onChange={handleBlogPostFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div className="form-group">
                <label htmlFor="blog-seo-metaDescription" className="block text-sm font-medium">SEO Meta Description</label>
                <textarea id="blog-seo-metaDescription" name="seo.metaDescription" value={blogPostForm.seo?.metaDescription || ''} onChange={handleBlogPostFormChange} rows={2} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="blog-seo-keywords" className="block text-sm font-medium">SEO Keywords</label>
                <input type="text" id="blog-seo-keywords" name="seo.keywords" value={blogPostForm.seo?.keywords || ''} onChange={handleBlogPostFormChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <div className="flex justify-end space-x-4 mt-6">
                <button
                  type="button"
                  onClick={() => { setEditingBlogPostId(null); setBlogPostForm({}); }}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors duration-200"
                  style={{ backgroundColor: siteData.settings.theme.primaryColor }}
                >
                  Save Post
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            {currentBlogPosts.length === 0 ? (
              <p className="text-center text-gray-600">No blog posts added yet. Click "Add New Blog Post" to start.</p>
            ) : (
              currentBlogPosts.map((post) => (
                <div key={post.id} className="flex flex-col md:flex-row items-center justify-between p-4 border border-gray-200 rounded-lg bg-white shadow-sm">
                  <h4 className="text-lg font-medium" style={{ color: siteData.settings.theme.secondaryColor }}>{post.title}</h4>
                  <div className="flex space-x-2 mt-2 md:mt-0">
                    <button
                      onClick={() => handleEditBlogPost(post.id)}
                      className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteBlogPost(post.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;
