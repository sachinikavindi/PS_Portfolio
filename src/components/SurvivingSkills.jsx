import React, { useState } from 'react';
import survival1 from '../assets/survival1.png';
import survival2 from '../assets/survival2.png';
import './Contents.css';

const SurvivingSkills = () => {
  const groupMembers = [
    { name: 'Sachini Kavindya', saNumber: 'SA23215542' },
    { name: 'Kulara Jayawardhana', saNumber: 'SA23647350' },
    { name: 'Oshini', saNumber: 'SA23646056' },
    { name: 'Imashi Vithanage', saNumber: 'SA23231214' },
    { name: 'Kavindu Bogahawatha', saNumber: 'SA23727540' },
    { name: 'Imaal Bulathsinhala', saNumber: 'SA23704534' },
    { name: 'Lasindu Anjana', saNumber: 'SA23416680' },
    { name: 'Pramod Lakshan', saNumber: 'SA23728158' },
    { name: 'Sithija Vithanage', saNumber: 'SA23638204' }
  ];

  const decidedFoods = [
    'Spaghetti',
    'Watalappan',
    'Fruit/Sausage kebabs',
    'Chocolate cakes',
    'Waffles',
    'Iced Coffee'
  ];

  // Use bundler-resolved asset imports to avoid base path issues
  const [img1Src] = useState(survival1);
  const [img2Src] = useState(survival2);
  const handleImg1Error = () => {};
  const handleImg2Error = () => {};

  return (
    <section id="surviving-skills-and-discussion-for-food-festival" className="contents">
      <div className="container">
        <h2 className="section-title"> Surviving Skills and Discussion for Food Festival</h2>
        <div style={{ color: '#9ca3af', marginTop: '8px', textAlign: 'center' }}>01/07/2025</div>
        <p className="section-description">
          This week, Madam divided the class into Food Festival groups. Our group has 10 members.
          We also discussed what food we are going to make for the festival and listed the ideas below.
        </p>

        <div style={{display:'grid', gridTemplateColumns:'1fr', gap:'24px'}}>
          <div className="card">
            <h3 style={{marginBottom:'12px'}}>Survival Task</h3>
            <p style={{color:'#b0b0b0', marginBottom:'12px'}}>
              First, Madam divided students into groups and assigned a survival task. We were given a scenario and a list of equipment.
              As a group, we had to identify the most important items and select only ten that would help us survive in that situation.
            </p>
            <h4 style={{marginBottom:'10px'}}>Top 8 essential items we selected</h4>
            <ol style={{paddingLeft:'20px', color:'#fff'}}>
              <li>Oxygen Tank</li>
              <li>Water Recycling Packet</li>
              <li>Item 3</li>
              <li>Solar Powered Heating Blanket</li>
              <li>Rope</li>
              <li>Compass</li>
              <li>Dried Food</li>
              
            </ol>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginTop:'16px'}}>
              <img 
                src={img1Src}
                alt="Survival task worksheet 1"
                onError={handleImg1Error}
                style={{width:'100%', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)'}}
              />
              <img 
                src={img2Src}
                alt="Survival task worksheet 2"
                onError={handleImg2Error}
                style={{width:'100%', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)'}}
              />
            </div>
          </div>

          <div className="card">
            <h3 style={{marginBottom:'12px'}}>Group Members</h3>
            <ul style={{listStyle:'none', padding:0, margin:0, display:'grid', gap:'10px'}}>
              {groupMembers.map((m, idx) => (
                <li key={idx} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'12px', padding:'12px 16px'}}>
                  <span style={{fontWeight:600, color:'#fff'}}>{m.name}</span>
                  <span style={{color:'#9ca3af'}}>{m.saNumber}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 style={{marginBottom:'12px'}}>Foods We Plan To Make</h3>
            <ul style={{listStyle:'none', padding:0, margin:0, display:'grid', gap:'10px'}}>
              {decidedFoods.map((food, idx) => (
                <li key={idx} style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'12px', padding:'12px 16px', color:'#fff', fontWeight:600}}>
                  {food}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SurvivingSkills;


