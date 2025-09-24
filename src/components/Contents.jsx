import React from 'react';
import './Contents.css';

const Contents = () => {
  const topics = [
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

  return (
    <section id="contents" className="contents">
      {/* Contents Bubbles Animation */}
      <div className="contents-bubbles-container">
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
        <div className="contents-bubble"></div>
      </div>
      <div className="container">
        <h2 className="section-title">Contents</h2>
        <div className="contents-list">
          {topics.map((topic, idx) => (
            <div className="contents-card" key={topic}>
              <div className="contents-card-index">{idx + 1}</div>
              <a href={`#${toId(topic)}`} className="contents-card-title">{topic}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contents;
