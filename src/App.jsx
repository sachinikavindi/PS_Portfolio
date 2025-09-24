import React, { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Contents from './components/Contents';
// ...existing code...

import Contact from './components/Contact';
import IntroductionToProfessionalSkills from './components/INTRODUCTION TO PROFESSIONAL SKILLS';
import SurvivingSkills from './components/SurvivingSkills';
import KeyNoteSpeeches from './components/KeyNoteSpeeches';
import ResearchWriting from './components/ResearchWriting';
import FoodFestival from './components/FoodFestival';
import InterviewSkills from './components/InterviewSkills';
import EmailWriting from './components/EmailWriting';
import NegotiationSkills from './components/NegotiationSkills';
import CVResume from './components/CVResume';

function App() {
  const [activeTopicId, setActiveTopicId] = useState('');
  const toId = (title) => {
    if (title === 'INTRODUCTION TO PROFESSIONAL SKILLS') return 'intro-ps';
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const additionalSections = [
    'CV Resume',
    'Surviving Skills and Discussion for Food Festival',
    'Key Note Speechers Assignment',
    'Research Writing',
    'Food festival',
    'INTERVIEW SKILLS',
    'EMAIL WRITING',
    'NEGOTIATION SKILLS',
  ];

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      setActiveTopicId(hash);
    };
    window.addEventListener('hashchange', syncFromHash);
    // initial
    syncFromHash();
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Contents />
      {activeTopicId === 'intro-ps' && <IntroductionToProfessionalSkills />}
      {activeTopicId === 'surviving-skills-and-discussion-for-food-festival' && <SurvivingSkills />}
      {activeTopicId === 'key-note-speechers-assignment' && <KeyNoteSpeeches />}
      {activeTopicId === 'research-writing' && <ResearchWriting />}
      {activeTopicId === 'food-festival' && <FoodFestival />}
      {activeTopicId === 'interview-skills' && <InterviewSkills />}
  {activeTopicId === 'email-writing' && <EmailWriting />}
  {activeTopicId === 'negotiation-skills' && <NegotiationSkills />}
  {activeTopicId === 'cv-resume' && <CVResume />}
  {/* Removed Education, Projects, and Skills components */}
  <Contact />
    </div>
  );
}

export default App;