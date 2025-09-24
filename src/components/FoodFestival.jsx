function FoodFestivalSlideshow() {
  const slides = [
    { type: 'image', src: foodfes1, alt: 'Food Festival 1' },
    { type: 'image', src: foodfes2, alt: 'Food Festival 2' },
    { type: 'video', src: foodfes3, alt: 'Food Festival Video' }
  ];
  const [index, setIndex] = React.useState(0);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  return (
    <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
      {slides[index].type === 'image' ? (
        <img
          src={slides[index].src}
          alt={slides[index].alt}
          style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 2px 8px #0002', minHeight: '300px', objectFit: 'cover' }}
        />
      ) : (
        <video
          src={slides[index].src}
          controls
          style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 2px 8px #0002', minHeight: '300px', objectFit: 'cover' }}
        >
          Your browser does not support the video tag.
        </video>
      )}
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
      <div style={{ marginTop: '8px', color: '#ccc' }}>{index + 1} / {slides.length}</div>
    </div>
  );
}
import React from 'react';
import './Contents.css';
import foodfes1 from '../assets/foodfes1.jpeg';
import foodfes2 from '../assets/foodfes2.jpeg';
import foodfes3 from '../assets/foodfes3.mp4';

const FoodFestival = () => {
  const items = [
    'Spaghetti',
    'Watalappan',
    'Fruit/Sausage kebabs',
    'Chocolate cakes',
    'Waffles',
    'Iced Coffee',
  ];

  const team = [
    { name: 'Sachini Kavindya (SA23215542)', role: 'Food Preparation & Cashier', responsibilities: 'Prepared waffles' },
    { name: 'Kulara Jayawardhana (SA23647350)', role: 'Food Preparation & Cashier', responsibilities: 'Prepared spaghetti' },
    { name: 'Oshini (SA23646056)', role: 'Food Preparation', responsibilities: 'Prepared Watalapan' },
    { name: 'Imashi Vithanage (SA23231214)', role: 'Food Preparation', responsibilities: 'Prepared fruit kebab' },
    { name: 'Kavindu Bogahawatha (SA23727540)', role: 'Decoration & Marketing', responsibilities: 'Brought decoration materials and handled marketing' },
    { name: 'Imaal Bulathsinhala (SA23704534)', role: 'Procurement & Sales, Food Preparation', responsibilities: 'Purchased items and sold food; spaghetti' },
    { name: 'Lasindu Anjana (SA23416680)', role: 'Decoration & Sales', responsibilities: 'Brought decoration materials and sold food' },
    { name: 'Pramod Lakshan (SA23728158)', role: 'Decoration & Cashier', responsibilities: 'Handled decoration and cashier duties' },
    { name: 'Yasaswin Batuwanthudawa (SA23377226)', role: 'Transportation', responsibilities: 'Helped with all the transport' },
    { name: 'Sithija Vithanage (SA23638204)', role: 'Food Preparation & Procurement', responsibilities: 'Purchased cups, spinach, spoons, vegetables, etc.' },
  ];

  return (
    <section id="food-festival" className="contents">
      <div className="container">
        <h2 className="section-title">Chapter 07 : Food Festival</h2>
        <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>29/07/2025</div>
        <div className="card" style={{ padding: '24px', display: 'grid', gap: '16px' }}>
          <p className="section-description">
            Our food stall, <b>Chandraapala Stall</b>, had 10 members. We sold {items.join(', ')}. We were
            lucky to get a spot next to the elevators, so people stepping out first saw our stall. Our
            menu was unique and suited to lunch time, which helped bring more customers. We also used simple
            strategies like reducing the price on the last five pasta cups—while keeping a profit margin—so we
            could finish all units.
          </p>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Menu Highlights</h3>
            <ul style={{ color: '#b0b0b0', paddingLeft: '20px' }}>
              {items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '8px' }}>Team Roles and Responsibilities</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
                <thead>
                  <tr style={{ color: '#fff', textAlign: 'left' }}>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Team Member</th>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Role</th>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Responsibilities</th>
                  </tr>
                </thead>
                <tbody>
                  {team.map((m) => (
                    <tr key={m.name} style={{ color: '#b0b0b0', background: 'rgba(255,255,255,0.03)' }}>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{m.name}</td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{m.role}</td>
                      <td style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{m.responsibilities}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
            {/* Food Festival Gallery */}
            <div style={{ marginTop: '32px', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '16px' }}>Food Festival Gallery</h3>
              <FoodFestivalSlideshow />
            </div>
        </div>
      </div>
    </section>
  );
};

export default FoodFestival;


