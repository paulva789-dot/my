import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import { initReveal } from './utils/reveal';
import Loader from './components/Loader';
import ScrollToTop from './components/ScrollToTop';
import ScrollControls from './components/ScrollControls';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';

/** Re-arms the scroll reveal whenever a new page's markup lands. */
const Reveal: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(initReveal);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  if (showLoader) {
    return <Loader isVisible={true} />;
  }

  return (
    <Router>
      <ScrollToTop />
      <Reveal />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScrollControls />
    </Router>
  );
};

export default App;