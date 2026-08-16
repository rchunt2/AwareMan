
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Pillars from './components/Pillars';
import Speaking from './components/Speaking';
import Media from './components/Media';
import Insights from './components/Insights';
import Contact from './components/Contact';
import Process from './components/Process';
import BlogPage from './components/BlogPage';
import SiteFooter from './components/SiteFooter';

const App: React.FC = () => {
  const blogMatch = window.location.pathname.match(/^\/blog(?:\/([^/]+))?\/?$/);

  if (blogMatch) {
    return <BlogPage slug={blogMatch[1] ? decodeURIComponent(blogMatch[1]) : undefined} />;
  }

  return (
    <div className="min-h-screen selection:bg-exodus selection:text-white">
      <Navbar />
      <Hero />
      <Pillars />
      <Process />
      <Speaking />
      <About />
      <Insights />
      <Media />
      <Contact />
      <SiteFooter />
    </div>
  );
};

export default App;
