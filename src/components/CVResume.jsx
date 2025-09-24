import React from 'react';
import './Contents.css';
// Import the requested PDF from src/assets (supports spaces in filename)
import cvFile from '../assets/sachini cv.pdf';

const CVResume = () => {
  return (
    <section id="cv-resume" className="contents">
      <div className="container">
        <h2 className="section-title">CV Resume</h2>
        <div className="card" style={{ padding: '24px', display: 'grid', gap: '16px' }}>
          <div>
            <iframe
              title="Sachini Kavindya CV"
              src={cvFile}
              style={{ width: '100%', height: '600px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CVResume;


