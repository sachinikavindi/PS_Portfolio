import React from 'react';
import './Contents.css';

const EmailWriting = () => {
  return (
    <section id="email-writing" className="contents">
      <div className="container">
        <h2 className="section-title">EMAIL WRITING</h2>
        <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>12/08/2025</div>
        <div className="card" style={{ marginTop: '32px', padding: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>How to Write Clear, Professional, and Respectful Academic or Business Emails</h3>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px', marginBottom: '16px' }}>
            <li><b>Be clear and specific about the topic of the email.</b> The subject line should be the main point of the email.</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Greetings</h4>
          <p>Do not include a greeting, such as “hello” or “greetings.”</p>
          <p>For all formal e-mail communication use: <b>Dear + Recipient’s Title + Last name</b>.</p>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px', marginBottom: '16px' }}>
            <li>Dear Professor Gordon</li>
            <li>Dear Mr. Gordon</li>
            <li>Dear Ms. Green</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Closings</h4>
          <b>Acceptable Closings:</b>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Best</li>
            <li>Kind regards</li>
            <li>Regards</li>
            <li>Sincerely</li>
          </ul>
          <b>Inappropriate Closings:</b>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Love</li>
            <li>Yours/Yours truly</li>
            <li>xoxo</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Tone</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Polite and respectful – Use courteous language and show respect.</li>
            <li>Professional – Avoid slang or casual language; keep it formal.</li>
            <li>Clear and concise – Be direct but respectful, without unnecessary detail.</li>
            <li>Non-demanding – Make requests gently, not as commands.</li>
            <li>Grateful – Always thank the recipient for their time or help.</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>Before You Hit ‘Send’</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Check name and greeting.</li>
            <li>Use proper tone and language.</li>
            <li>Review spelling and grammar.</li>
            <li>Include a subject line and closing.</li>
            <li>Read carefully and answer fully.</li>
            <li>Be calm.</li>
            <li>Reply appropriately.</li>
          </ul>
          <h4 style={{ marginTop: '16px', marginBottom: '8px' }}>After You Hit ‘Send’</h4>
          <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
            <li>Remember, emails are not for issues that are time sensitive.</li>
            <li>If you have sent an email after 5pm or on the weekend, you shouldn’t expect a response until the recipient returns to work.</li>
            <li>If you have asked for assistance, a follow-up email may be necessary.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default EmailWriting;


