// Simple slideshow component
function Slideshow() {
  const images = [
    { src: interview1, alt: 'Interview outfits for women' },
    { src: interview2, alt: 'Interview outfits for men' }
  ];
  const [index, setIndex] = React.useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
      <img
        src={images[index].src}
        alt={images[index].alt}
        style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 2px 8px #0002', minHeight: '300px', objectFit: 'cover' }}
      />
      <button
        onClick={prev}
        style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', background: '#222', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '20px' }}
        aria-label="Previous"
      >&#8592;</button>
      <button
        onClick={next}
        style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', background: '#222', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '20px' }}
        aria-label="Next"
      >&#8594;</button>
      <div style={{ marginTop: '8px', color: '#ccc' }}>{index + 1} / {images.length}</div>
    </div>
  );
}
import React from 'react';
import interview1 from '../assets/interview1.png';
import interview2 from '../assets/interview2.jpeg';
import './Contents.css';

const InterviewSkills = () => {
  const successful = [
    'Were specific & consistent',
    'Used company name',
    'Showed research about company',
    'Used technical jargon',
    'Asked questions',
    'Spoke more than interviewer',
    'Made eye contact, smiled',
    'Accepted topic shift',
  ];

  const unsuccessful = [
    'Had vague ideas',
    "Didn't use jargon",
    'Gave short answers',
    'Asked few questions',
    'Made little eye contact',
    'Resisted topic shift',
    "Didn't know about the company",
    'Rarely used company name',
  ];

  const sixCs = ['Clear', 'Concise', 'Correct', 'Complete', 'Concrete', 'Courteous'];

  const commSkills = ['Non-verbal communication', 'Listening', 'Responding', 'Questioning'];

  const details = ['What to wear', 'What to take', 'What to note down', 'How to get there'];

  return (
    <section id="interview-skills" className="contents">
      <div className="container">
        <h2 className="section-title">Chapter 08 : Interview Skills</h2>
        <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>05/08/2025</div>

        <div className="card" style={{ padding: '24px', display: 'grid', gap: '16px' }}>
          <p className="section-description">
            A job interview is not only a test of knowledge; it is a two-way conversation to check if both
            sides are a good match. Good preparation—learning about the company, the role, and yourself—reduces
            nerves and builds confidence.
          </p>

          <div>
            <h3 style={{ marginBottom: '8px' }}>The Best Interview Strategy</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>What do I want the interviewer to know about me?</li>
              <li>What weaknesses should I minimize?</li>
              <li>What do I need to learn about the job or organization?</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>The Role of Effective Communication</h3>
            <p className="section-description">
              Your answers and body language show your attitude and style. Strong communication helps you make
              a positive impression.
            </p>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              {commSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Effective Communication Strategies</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Know the job/company well.</li>
              <li>Respond to topic shift.</li>
              <li>Use industry terms and technical jargon.</li>
              <li>Use specifics and examples.</li>
              <li>Ask questions where appropriate.</li>
              <li>Speak more than the interviewer.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Successful vs Unsuccessful Candidates</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="card" style={{ padding: '16px' }}>
                <h4 style={{ marginBottom: '8px', color: '#fff' }}>Successful Candidates</h4>
                <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
                  {successful.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div className="card" style={{ padding: '16px' }}>
                <h4 style={{ marginBottom: '8px', color: '#fff' }}>Unsuccessful Candidates</h4>
                <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
                  {unsuccessful.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Active Listening</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Pay attention.</li>
              <li>Show that you are listening.</li>
              <li>Seek clarification when needed.</li>
              <li>Do not judge too quickly.</li>
              <li>Respond appropriately.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>6 C’s of Effective Communication</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              {sixCs.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Language Support</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Describe your personality using adjectives.</li>
              <li>Express strengths in present tense.</li>
              <li>Describe education/experience using past simple and present perfect.</li>
              <li>Explain your future goals.</li>
              <li>Structure answers clearly and fix pronunciation issues.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Interview Structure</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Introduction</li>
              <li>Evidence-speaking</li>
              <li>Your questions</li>
              <li>Closure</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Other Interview Details</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              {details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
          {/* Interview Outfits Images */}
          <div style={{ marginTop: '32px', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '16px' }}>Interview Outfits Examples</h3>
            <Slideshow />
          </div>
      </div>
    </section>
  );
};

export default InterviewSkills;


