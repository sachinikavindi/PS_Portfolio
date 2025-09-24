import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [currentTopicId, setCurrentTopicId] = useState('');

  const topics = [
    'CV Resume',
    'INTRODUCTION TO PROFESSIONAL SKILLS',
    'Surviving Skills and Discussion for Food Festival',
    'Key Note Speechers Assignment',
    'Research Writing',
    'Food festival',
    'INTERVIEW SKILLS',
    'EMAIL WRITING',
    'NEGOTIATION SKILLS',
  ];

  const toId = (title) => {
    if (title === 'INTRODUCTION TO PROFESSIONAL SKILLS') return 'intro-ps';
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const idToTitle = topics.reduce((acc, t) => {
    acc[toId(t)] = t;
    return acc;
  }, {});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && idToTitle[hash]) {
        setCurrentTopicId(hash);
        setActiveSection(hash);
      } else if (hash) {
        setActiveSection(hash);
        setCurrentTopicId('');
      } else {
        setCurrentTopicId('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', syncFromHash);
    // initial
    syncFromHash();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    // Ensure hash updates so dynamic sections render, then scroll
    if (window.location.hash !== `#${sectionId}`) {
      window.location.hash = sectionId;
    }
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span className="logo-text">Sachini Kavindya</span>
            <span className="logo-text">SA23215542</span>
          </div>
          
          <nav className="nav">
            <ul className="nav-list">
              <li>
                <a 
                  href="#home" 
                  className={activeSection === 'home' ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('home');
                  }}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#contents" 
                  className={activeSection === 'contents' ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contents');
                  }}
                >
                  Contents
                </a>
              </li>
              <li>
                <a 
                  href="#cv-resume" 
                  className={activeSection === 'cv-resume' ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('cv-resume');
                  }}
                >
                  CV Resume
                </a>
              </li>
              {currentTopicId && idToTitle[currentTopicId] && currentTopicId !== 'cv-resume' && (
                <li>
                  <a
                    href={`#${currentTopicId}`}
                    className={activeSection === currentTopicId ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(currentTopicId);
                    }}
                  >
                    {idToTitle[currentTopicId]}
                  </a>
                </li>
              )}
              <li>
                <a 
                  href="#contact" 
                  className={activeSection === 'contact' ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div className="social-links">
            <a href="https://github.com/sachinikavindi" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/sachini-kavindya/" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:sachini.kavindya@gmail.com" className="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.844l9.52 7.173 9.52-7.173h.844c.904 0 1.636.732 1.636 1.636z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
