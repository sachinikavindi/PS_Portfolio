import React from 'react';
import './Contents.css';

const ResearchWriting = () => {
  return (
    <section id="research-writing" className="contents">
      <div className="container">
        <h2 className="section-title">Chapter 06 : Research Writing</h2>
        <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>2025/07/08</div>

        <div className="card" style={{ padding: '24px', display: 'grid', gap: '16px' }}>
          <div>
            <h3 style={{ marginBottom: '8px' }}>Background of the Study</h3>
            <p className="section-description">
              This study looks at how language policy is managed in Sri Lanka, especially in higher education.
              In a multilingual country with Sinhala, Tamil, and English, language policy strongly affects how
              students and lecturers communicate, teach, and learn. The focus here is on state universities,
              with special attention to the University of Ruhuna, to understand how these policies shape
              students’ academic experiences and success.
            </p>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Research Problem</h3>
            <p className="section-description">
              Although language policy clearly influences learning outcomes, its real impact inside Sri Lankan
              state universities has not been studied enough. The key question is how current policies affect
              students’ ability to follow lessons, engage with content, and perform well in a multilingual
              environment. There is a gap in understanding the link between policy design, implementation, and
              students’ day‑to‑day learning experiences.
            </p>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Research Objectives</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Assess how language planning and policy are implemented at the Faculty of Management and Finance, University of Ruhuna.</li>
              <li>Examine how policy affects teaching, learning, and communication within the faculty.</li>
              <li>Identify challenges faced by students and staff in a multilingual setting.</li>
              <li>Understand students’ and educators’ views on the role of language in academic success.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Literature Review (Brief)</h3>
            <p className="section-description">
              Global research shows that clear, well‑implemented language policies support better participation,
              comprehension, and results, while weak policies create barriers to learning. In Sri Lanka, major
              policy shifts—such as the Sinhala Only Act (1956) and later bilingual approaches—still influence
              classrooms today. Universities must handle mixed language proficiency across Sinhala, Tamil, and
              English; this study explores how such policies currently shape students’ learning in higher
              education.
            </p>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Significance of the Study</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              <li>Provides evidence on how language policy works in Sri Lankan universities.</li>
              <li>Offers practical recommendations to improve policies for better outcomes.</li>
              <li>Shows how language affects engagement, learning, and overall performance.</li>
              <li>Helps policymakers and administrators manage linguistic diversity in classrooms.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Methodology (Overview)</h3>
            <p className="section-description">
              A qualitative approach will be used. Data will be collected through interviews and surveys with
              students, lecturers, and administrators at the Faculty of Management and Finance, University of
              Ruhuna. The findings may also be useful to other faculties and universities in Sri Lanka.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchWriting;


