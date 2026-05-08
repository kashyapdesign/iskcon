'use client';
import { useState } from 'react';
import Link from 'next/link';
import Modal from './Modal';

const sevas = [
  { icon: '🐄', title: 'GauShala Seva',  desc: 'Serve and protect the sacred cows under temple care. Your donation provides nourishment and shelter.',  href: '/donation', amount: '₹1,500', amountNum: 1500 },
  { icon: '🍽️', title: 'Annadan Seva',   desc: 'Distribute prasadam to thousands of pilgrims and devotees. Feed the hungry, serve the divine.',         href: '/donation', amount: '₹1,000', amountNum: 1000 },
  { icon: '🌸', title: 'Deity Seva',     desc: 'Offer flowers, garlands and decorations at the lotus feet of Lord Ram and Sita Devi in the temple.',     href: '/donation', amount: '₹500',   amountNum: 500  },
];

const fLabel = { display:'block', fontSize:'.78rem', fontWeight:600, color:'#6a4020', marginBottom:'.35rem', textTransform:'uppercase', letterSpacing:'.08em', fontFamily:'var(--font-poppins),sans-serif' };
const fInput = { width:'100%', padding:'.7rem 1rem', border:'1.5px solid rgba(237,104,0,.25)', borderRadius:'.75rem', fontSize:'.9rem', fontFamily:'var(--font-poppins),sans-serif', color:'#1a0900', background:'white', outline:'none', boxSizing:'border-box' };

export default function DonationSection() {
  const [modal, setModal]       = useState(false);
  const [activeSeva, setActive] = useState(sevas[0]);
  const [submitted, setSubmitted] = useState(false);

  const openModal = (seva) => { setActive(seva); setSubmitted(false); setModal(true); };

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      <section className="sec-dark">
        <div className="wrap">
          <div className="reveal" style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <span className="section-badge light">Seva Opportunities</span>
            <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.75rem)', fontWeight:700, color:'white', marginBottom:'.75rem' }}>
              Serve the <span className="gradient-text-gold">Divine</span>
            </h2>
            <div className="gold-line-center" />
            <p style={{ color:'rgba(255,255,255,.6)', maxWidth:'540px', margin:'0 auto', fontSize:'.95rem', lineHeight:1.75 }}>
              Every act of seva is an offering to the Lord. Choose your path of devotional service and make a difference today.
            </p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1.5rem' }}>
            {sevas.map((seva, i) => (
              <div key={seva.title} className={`card-glass reveal d${(i+1)*100}`} style={{ padding:'2rem' }}>
                <div className="seva-icon-dark" style={{ marginBottom:'1.25rem' }}>{seva.icon}</div>
                <h3 style={{ fontSize:'1.1rem', fontWeight:700, color:'white', marginBottom:'.75rem', fontFamily:'var(--font-cinzel),serif' }}>{seva.title}</h3>
                <p style={{ fontSize:'.875rem', lineHeight:1.75, color:'rgba(255,255,255,.6)', marginBottom:'1.5rem' }}>{seva.desc}</p>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 1.25rem', background:'rgba(237,104,0,.08)', borderRadius:'.875rem', marginBottom:'1.25rem', border:'1px solid rgba(237,104,0,.15)' }}>
                  <span style={{ fontSize:'.75rem', fontWeight:600, color:'rgba(255,255,255,.5)', textTransform:'uppercase', letterSpacing:'.1em' }}>Suggested Seva</span>
                  <span style={{ fontSize:'1.1rem', fontWeight:700, color:'#ed6800', fontFamily:'var(--font-cinzel),serif' }}>{seva.amount}</span>
                </div>
                <button onClick={() => openModal(seva)} className="btn-primary" style={{ width:'100%', justifyContent:'center', border:'none', cursor:'pointer' }}>
                  Donate Now 🙏
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={`🙏 ${activeSeva.title} Donation`}>
        {submitted ? (
          <div style={{ textAlign:'center', padding:'2rem 0' }}>
            <div style={{ fontSize:'3.5rem', marginBottom:'1rem' }}>🙏</div>
            <h4 style={{ fontFamily:'var(--font-cinzel),serif', fontSize:'1.1rem', fontWeight:700, color:'#1a0900', marginBottom:'.75rem' }}>Hare Krishna!</h4>
            <p style={{ fontSize:'.9rem', lineHeight:1.75, color:'#6a4020' }}>Your donation request for <strong>{activeSeva.title}</strong> has been received. Our seva team will contact you shortly. May Lord's blessings be with you.</p>
            <button onClick={() => setModal(false)} className="btn-primary" style={{ marginTop:'1.5rem', border:'none', cursor:'pointer' }}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            <div>
              <label style={fLabel}>Seva Type</label>
              <select value={activeSeva.title} onChange={e => setActive(sevas.find(s=>s.title===e.target.value))} style={fInput}>
                {sevas.map(s => <option key={s.title} value={s.title}>{s.title} — {s.amount}</option>)}
              </select>
            </div>
            <div>
              <label style={fLabel}>Full Name *</label>
              <input required style={fInput} type="text" placeholder="Your full name" />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={fLabel}>Email *</label>
                <input required style={fInput} type="email" placeholder="email@example.com" />
              </div>
              <div>
                <label style={fLabel}>Phone *</label>
                <input required style={fInput} type="tel" placeholder="+91 00000 00000" />
              </div>
            </div>
            <div>
              <label style={fLabel}>Donation Amount (₹) *</label>
              <input required style={fInput} type="number" defaultValue={activeSeva.amountNum} min="1" placeholder="Enter amount" />
            </div>
            <div>
              <label style={fLabel}>Message (Optional)</label>
              <textarea style={{ ...fInput, minHeight:'80px', resize:'vertical' }} placeholder="Any special note or dedication..." />
            </div>
            <button type="submit" className="btn-primary" style={{ width:'100%', justifyContent:'center', border:'none', cursor:'pointer', marginTop:'.5rem' }}>
              🙏 Submit Donation Request
            </button>
            <p style={{ fontSize:'.72rem', color:'#8a6040', textAlign:'center' }}>Our team will reach out within 24 hours to confirm your seva.</p>
          </form>
        )}
      </Modal>
    </>
  );
}
