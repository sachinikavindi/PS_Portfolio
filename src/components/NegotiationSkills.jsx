import negoVideo from '../assets/nego.mp4';
import React from 'react';
import './Contents.css';

const NegotiationSkills = () => {
  return (
    <section id="negotiation-skills" className="contents">
      <div className="container">
        <h2 className="section-title">NEGOTIATION SKILLS</h2>
         <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>02/09/2025</div>
        <div className="card" style={{ marginTop: '32px', padding: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Effective negotiation skills are essential in various aspects of life, including business, personal relationships, and conflict resolution.</h3>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Objectives of Negotiation</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Preserving Relationships</li>
            <li>Resolving Conflicts</li>
            <li>Achieving better Agreements</li>
            <li>Building Trust and Rapport</li>
            <li>Gaining Competitive Advantage</li>
            <li>Adapting to different situations</li>
            <li>Promoting Social change</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Prepare Thoroughly</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Gather Information</li>
            <li>Identifying Interests</li>
            <li>Set clear Goals</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Factors That Influence Negotiation Style</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Cultural Sensitivity</li>
            <li>Economic Literacy</li>
            <li>Legal Knowledge</li>
            <li>Ethical Consideration</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Establish Clear Objectives</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Prioritize your Goals</li>
            <li>Quantifying when possible</li>
            <li>Know your Walk-away point</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Negotiate Effectively</h4>
          <b>BATNA – Best Alternative to a Negotiated Agreement</b> is the course of action that a person can take if the current negotiation ends without an agreement. In other words, a Plan B.
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px', marginTop: '8px' }}>
            <li>Step 1 : Identify your current situation.</li>
            <li>Step 2 : Evaluate your BATNA.</li>
            <li>Step 3 : Assess your current negotiation.</li>
            <li>Step 4 : Determine your reservation point.</li>
            <li>Step 5 : Use BATNA in the negotiation.</li>
            <li>Step 6 : Negotiate based on BATNA.</li>
          </ul>
          <b>ZOPA – Zone Of Possible Agreement</b><br />It is the range in a negotiation within which a deal that satisfies both parties can be reached. It is crucial for a successful negotiation because it indicates the potential for an agreement that both parties find acceptable.
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px', marginTop: '8px' }}>
            <li>Step 1 : Identify your Aspiration range.</li>
            <li>Step 2 : Identify other party’s Aspiration range.</li>
            <li>Step 3 : Determine the overlapping range.</li>
            <li>Step 4 : Prepare and communicate effectively.</li>
            <li>Step 5 : Engage in negotiation.</li>
            <li>Step 6 : Reach an agreement.</li>
          </ul>
          <h4 style={{ marginTop: '32px', marginBottom: '8px' }}>Assignment Topic</h4>
          <p>Sir divided students into several groups and gave a negotiation situation. Two students from each group had to recreate that scenario.</p>
          <div style={{ marginTop: '32px', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '16px' }}>Negotiation Skills Assignment Video</h3>
            <video
              src={negoVideo}
              controls
              style={{ maxWidth: '90%', borderRadius: '8px', boxShadow: '0 2px 8px #0002', marginBottom: '24px' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NegotiationSkills;


