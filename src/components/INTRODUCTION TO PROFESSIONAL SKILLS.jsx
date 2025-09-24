import React from 'react';
import './Contents.css';


const IntroductionToProfessionalSkills = () => {
  return (
    <section id="intro-ps" className="contents">
      <div className="container">
        <h2 className="section-title">Introduction to Professional Skills</h2>
        <div className="card" style={{ marginTop: '24px', padding: '24px' }}>
          <h3>Course Overview</h3>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li><b>Assessment:</b> 100% continuous assessment</li>
            <li><b>Assignment 1 (30%):</b> CV, Cover Letter, Mock Interview</li>
            <li><b>Assignment 2 (20%):</b> Food Festival & Report</li>
            <li><b>Assignment 3 (50%):</b> Self-Reflective Portfolio & Presentation</li>
            <li><b>Attendance:</b> Compulsory</li>
            <li><b>Enrolment Key:</b> PS25@</li>
          </ul>
          <h3 style={{ marginTop: '24px' }}>Key Topics</h3>
          <div style={{border:'1px solid #ccc', borderRadius:'8px', padding:'16px', marginBottom:'24px', background:'#181818'}}>
            <h4>Professional Skills & Employability</h4>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li><b>Professional Skills:</b> Also called soft skills or employability skills. These are non-technical abilities essential for workplace success and are transferable across different industries.</li>
              <li><b>Employability Skills:</b> Communication, teamwork, problem-solving, adaptability, time management, leadership.</li>
              <li><b>Skills Necessary for Employment:</b>
                <ul>
                  <li>Communication (verbal, written, non-verbal)</li>
                  <li>Critical thinking & problem-solving</li>
                  <li>Teamwork & collaboration</li>
                  <li>Adaptability & flexibility</li>
                  <li>Time management</li>
                  <li>Leadership</li>
                </ul>
              </li>
              <li><b>Workplace Skill Classification:</b>
                <ul>
                  <li>Technical Skills – job-specific expertise</li>
                  <li>Soft Skills – interpersonal/communication</li>
                  <li>Transferable Skills – usable across roles (e.g., adaptability, problem-solving)</li>
                </ul>
              </li>
            </ul>
            <h4 style={{ marginTop: '16px' }}>Values, Beliefs, Attitudes & Character</h4>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li><b>Values:</b> Core guiding principles (e.g., honesty, respect, integrity)</li>
              <li><b>Beliefs:</b> Personal convictions shaping worldview (e.g., optimism, growth mindset)</li>
              <li><b>Attitudes:</b> Predispositions toward people/situations (positive, open-minded, tolerant)</li>
              <li><b>Character:</b> Moral and ethical qualities (trustworthiness, fairness, courage)</li>
            </ul>
            <h4 style={{ marginTop: '16px' }}>Johari Window</h4>
            <p>Tool to understand self-awareness and interpersonal relationships.</p>
            <h4 style={{ marginTop: '16px' }}>Importance of Professional Skills</h4>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Enhance employability</li>
              <li>Ensure workplace success and harmony</li>
              <li>Support career advancement</li>
            </ul>
            <h4 style={{ marginTop: '16px' }}>Tips for Developing Professional Skills</h4>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Continuous learning (courses, workshops)</li>
              <li>Practice & application in real situations</li>
              <li>Seek feedback from mentors/colleagues</li>
              <li>Embrace challenges outside comfort zones</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroductionToProfessionalSkills;
