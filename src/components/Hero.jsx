import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      {/* Grid Matrix Animation */}
      <div className="matrix-grid">
        <svg className="matrix-svg" width="100%" height="100%">
          {/* Horizontal Lines */}
          {[...Array(8)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={`${(i + 1) * 12.5}%`}
              x2="100%"
              y2={`${(i + 1) * 12.5}%`}
              className="grid-line horizontal"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
          {/* Vertical Lines */}
          {[...Array(12)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${(i + 1) * 8.33}%`}
              y1="0"
              x2={`${(i + 1) * 8.33}%`}
              y2="100%"
              className="grid-line vertical"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
          {/* Grid Intersection Points */}
          {[...Array(8)].map((_, row) =>
            [...Array(12)].map((_, col) => (
              <circle
                key={`dot-${row}-${col}`}
                cx={`${(col + 1) * 8.33}%`}
                cy={`${(row + 1) * 12.5}%`}
                r="2"
                className="grid-dot"
                style={{ animationDelay: `${(row + col) * 0.1}s` }}
              />
            ))
          )}
          {/* Connection Lines (Network Effect) */}
          {[...Array(6)].map((_, i) => (
            <g key={`connection-${i}`} className="connection-group">
              <line
                x1={`${10 + i * 15}%`}
                y1={`${15 + i * 10}%`}
                x2={`${25 + i * 12}%`}
                y2={`${30 + i * 8}%`}
                className="connection-line"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              <line
                x1={`${20 + i * 10}%`}
                y1={`${25 + i * 12}%`}
                x2={`${45 + i * 8}%`}
                y2={`${40 + i * 6}%`}
                className="connection-line"
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            </g>
          ))}
        </svg>
      </div>
      

      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title" style={{ marginBottom: '32px' }}>Professional Skills</h1>
            <div className="hero-buttons">
              <a href="#about" className="btn btn-primary">
                Get Started
              </a>
             
            </div>
           
          </div>
          <div className="hero-image">
            <div className="tech-badges">
              <div className="tech-badge react">
                INTERVIEW SKILLS
              </div>
              <div className="tech-badge backend">
                CV WRITING
              </div>
              <div className="tech-badge mobile">
                PORTFOLIO MANAGEMENT
              </div>
              <div className="tech-badge ai">
                FOOD FESTIVAL
              </div>
            </div>
          </div>
        </div>
        
        <a href="#about" className="scroll-indicator">
          <div className="scroll-text">SCROLL DOWN</div>
          <div className="scroll-arrow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.41 8.84L12 13.42l4.59-4.58L18 10.25l-6 6-6-6z"/>
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
