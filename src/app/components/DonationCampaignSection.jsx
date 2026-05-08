'use client';
import { useState } from 'react';
import Modal from './Modal';

const campaigns = [
  {
    icon: '🐄', title: 'GauShala Seva', status: 'Active',
    desc: 'Our GauShala houses over 50 cows and calves. Your donation provides nutritious feed, veterinary care, and shelter for these sacred animals.',
    amount: '₹1,500', amountNum: 1500, impact: 'Feeds a cow for 1 week',
    img: '/gaushala.jpg',
  },
  {
    icon: '🍽️', title: 'Annadan Seva', status: 'Active',
    desc: 'Every day, ISKCON Ayodhya distributes free prasadam to thousands of pilgrims, sadhus, and underprivileged guests. Be part of this divine service.',
    amount: '₹1,000', amountNum: 1000, impact: 'Feeds 10 devotees for a day',
    img: '/prasadam-hall.jpg',
  },
  {
    icon: '🎪', title: 'Festival Campaign', status: 'Active',
    desc: 'Help us celebrate Janmashtami and Ram Navami with grandeur — decorations, sound, cultural programs, and distribution of sweets to all visitors.',
    amount: '₹2,500', amountNum: 2500, impact: 'Sponsors one festival decoration',
    img: '/festival-kirtan.jpg',
  },
];

const fLabel = { display:'block', fontSize:'.78rem', fontWeight:600, color:'#6a4020', marginBottom:'.35rem', textTransform:'uppercase', letterSpacing:'.08em', fontFamily:'var(--font-poppins),sans-serif' };
const fInput = { width:'100%', padding:'.7rem 1rem', border:'1.5px solid rgba(237,104,0,.25)', borderRadius:'.75rem', fontSize:'.9rem', fontFamily:'var(--font-poppins),sans-serif', color:'#1a0900', background:'white', outline:'none', boxSizing:'border-box' };

export default function DonationCampaignSection() {
  const [modal, setModal]         = useState(false);
  const [active, setActive]       = useState(campaigns[0]);
  const [submitted, setSubmitted] = useState(false);

  const openModal = (c) => { setActive(c); setSubmitted(false); setModal(true); };
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      <section className="sec-warm" id="campaigns">
        <div className="wrap">
          <div className="reveal" style={{ textAlign:'center', marginBottom:'3rem' }}>
            <span className="section-badge">Active Campaigns</span>
            <h2 style={{ fontSize:'clamp(1.8rem,3vw,2.6rem)', fontWeight:700, color:'#1a0900' }}>
              Current <span className="gradient-text">Seva Campaigns</span>
            </h2>
            <div className="gold-line-center" />
            <p style={{ color:'#6a4020', maxWidth:'520px', margin:'0 auto', fontSize:'.95rem', lineHeight:1.75 }}>
              These campaigns are live and actively accepting your contributions. Every donation is transparent and goes directly to the seva.
            </p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1.75rem' }}>
            {campaigns.map((c, i) => (
              <div key={c.title} className={`card-light reveal d${(i+1)*100}`} style={{ overflow:'hidden' }}>
                <div style={{ height:'10rem', position:'relative', overflow:'hidden' }}>
                  <img src={c.img} alt={c.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,transparent 50%,rgba(0,0,0,.5))', display:'flex', alignItems:'flex-end', padding:'1rem' }}>
                    <span className="tag tag-green">{c.status}</span>
                  </div>
                </div>
                <div style={{ padding:'1.75rem' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'.75rem', marginBottom:'1rem' }}>
                    <div className="seva-icon">{c.icon}</div>
                    <h3 style={{ fontFamily:'var(--font-cinzel),serif', fontSize:'1.05rem', fontWeight:700, color:'#1a0900' }}>{c.title}</h3>
                  </div>
                  <p style={{ fontSize:'.875rem', lineHeight:1.75, color:'#6a4020', marginBottom:'1.5rem' }}>{c.desc}</p>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'rgba(237,104,0,.06)', borderRadius:'.875rem', padding:'.875rem 1rem', marginBottom:'1.25rem', border:'1px solid rgba(237,104,0,.12)' }}>
                    <div>
                      <p style={{ fontSize:'.72rem', color:'#8a6040', textTransform:'uppercase', letterSpacing:'.1em' }}>Suggested</p>
                      <p style={{ fontFamily:'var(--font-cinzel),serif', fontSize:'1.1rem', fontWeight:700, color:'#ed6800' }}>{c.amount}</p>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <p style={{ fontSize:'.72rem', color:'#8a6040' }}>Your impact</p>
                      <p style={{ fontSize:'.82rem', fontWeight:600, color:'#4a2800' }}>{c.impact}</p>
                    </div>
                  </div>
                  <button onClick={() => openModal(c)} className="btn-primary" style={{ width:'100%', justifyContent:'center', border:'none', cursor:'pointer' }}>
                    🙏 Donate Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={`🙏 ${active.title}`}>
        {submitted ? (
          <div style={{ textAlign:'center', padding:'2rem 0' }}>
            <div style={{ fontSize:'3.5rem', marginBottom:'1rem' }}>🙏</div>
            <h4 style={{ fontFamily:'var(--font-cinzel),serif', fontSize:'1.1rem', fontWeight:700, color:'#1a0900', marginBottom:'.75rem' }}>Hare Krishna!</h4>
            <p style={{ fontSize:'.9rem', lineHeight:1.75, color:'#6a4020' }}>Your donation for <strong>{active.title}</strong> has been received. Our seva team will contact you to process your contribution. May Lord's blessings be with you always.</p>
            <button onClick={() => setModal(false)} className="btn-primary" style={{ marginTop:'1.5rem', border:'none', cursor:'pointer' }}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            <div>
              <label style={fLabel}>Seva Type</label>
              <select style={fInput} value={active.title} onChange={e => setActive(campaigns.find(c=>c.title===e.target.value))}>
                {campaigns.map(c => <option key={c.title} value={c.title}>{c.title} — {c.amount}</option>)}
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
              <input required style={fInput} type="number" defaultValue={active.amountNum} min="1" />
            </div>
            <div>
              <label style={fLabel}>Dedication / Message</label>
              <textarea style={{ ...fInput, minHeight:'75px', resize:'vertical' }} placeholder="In memory of / dedicated to..." />
            </div>
            <button type="submit" className="btn-primary" style={{ width:'100%', justifyContent:'center', border:'none', cursor:'pointer', marginTop:'.5rem' }}>
              🙏 Submit Donation
            </button>
            <p style={{ fontSize:'.72rem', color:'#8a6040', textAlign:'center' }}>Our team will reach out within 24 hours to confirm your seva.</p>
          </form>
        )}
      </Modal>
    </>
  );
}
