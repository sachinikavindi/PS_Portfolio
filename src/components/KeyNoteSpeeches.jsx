import React from 'react';
import './Contents.css';
import keyspeech1 from '../assets/keyspeech1.jpeg';
import keyspeech2 from '../assets/keyspeech2.jpeg';
import keyspeech3 from '../assets/keyspeech3.jpeg';

const KeyNoteSpeeches = () => {
  return (
    <section id="key-note-speechers-assignment" className="contents">
      <div className="container">
        <h2 className="section-title">Chapter 05 : Key Note Speechers Assignment</h2>
        <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>2025/07/08</div>
        <p className="section-description">
          We had to watch the SLIIT City University Research Conference live and write a simple summary of
          three keynote speakers. For each talk, I noted the main problem, the method they used, the key
          results, and why the work matters in real life. I tried to keep the explanations clear and easy to
          understand. After watching, I combined my notes into short paragraphs for each speaker, showing
          common ideas and the practical lessons I learned. The images below show my written summaries that I
          submitted for this assignment.
        </p>

        <div className="card" style={{ padding: '16px' }}>
          <div style={{display:'grid', gridTemplateColumns:'1fr', gap:'16px'}}>
            <img 
              src={keyspeech1}
              alt="Keynote summary 1"
              style={{width:'70%', maxWidth:'720px', margin:'0 auto', display:'block', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)'}}
            />
            <img 
              src={keyspeech2}
              alt="Keynote summary 2"
              style={{width:'70%', maxWidth:'720px', margin:'0 auto', display:'block', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)'}}
            />
            <img 
              src={keyspeech3}
              alt="Keynote summary 3"
              style={{width:'70%', maxWidth:'720px', margin:'0 auto', display:'block', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)'}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyNoteSpeeches;


