
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import AdminDashboard from './pages/AdminDashboard';
import { PHONE_NUMBER_DIGITS } from './constants';
import SEO from './components/SEO';
import AdminPanelLink from './components/AdminPanelLink';

function App() {
  return (
    <Router>
      <SiteDataProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path={`/about-avast-support-${PHONE_NUMBER_DIGITS}`} element={<About />} />
              <Route path={`/avast-services-support-${PHONE_NUMBER_DIGITS}`} element={<Services />} />
              <Route path={`/contact-avast-support-${PHONE_NUMBER_DIGITS}`} element={<Contact />} />
              <Route path={`/blog-avast-support-${PHONE_NUMBER_DIGITS}`} element={<BlogList />} />
              <Route path={`/blog/:slug`} element={<BlogPost />} />
              <Route path={`/admin-${PHONE_NUMBER_DIGITS}`} element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
          <AdminPanelLink /> {/* For easy access in development */}
        </div>
      </SiteDataProvider>
    </Router>
  );
}

export default App;
