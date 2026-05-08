'use client';
import { useState } from 'react';
import Modal from './Modal';

const fLabel = { display:'block', fontSize:'.78rem', fontWeight:600, color:'#6a4020', marginBottom:'.35rem', textTransform:'uppercase', letterSpacing:'.08em', fontFamily:'var(--font-poppins),sans-serif' };
const fInput = { width:'100%', padding:'.7rem 1rem', border:'1.5px solid rgba(237,104,0,.25)', borderRadius:'.75rem', fontSize:'.9rem', fontFamily:'var(--font-poppins),sans-serif', color:'#1a0900', background:'white', outline:'none', boxSizing:'border-box' };

export default function EventHeroBtns() {
  const [modal, setModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const scrollToSchedule = () => {
    const el = document.getElementById('schedule');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
        <button onClick={() => { setSubmitted(false); setModal(true); }} className="btn-primary" style={{ border:'none', cursor:'pointer' }}>
          📋 Register for Events
        </button>
        <button onClick={scrollToSchedule} className="btn-outline-light" style={{ cursor:'pointer' }}>
          🪔 Aarti Schedule
        </button>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="📋 Event Registration">
        {submitted ? (
          <div style={{ textAlign:'center', padding:'2rem 0' }}>
            <div style={{ fontSize:'3.5rem', marginBottom:'1rem' }}>🎉</div>
            <h4 style={{ fontFamily:'var(--font-cinzel),serif', fontSize:'1.1rem', fontWeight:700, color:'#1a0900', marginBottom:'.75rem' }}>Hare Krishna! You're Registered</h4>
            <p style={{ fontSize:'.9rem', lineHeight:1.75, color:'#6a4020' }}>Your registration has been received. Our events team will send you confirmation details shortly. We look forward to celebrating with you!</p>
            <button onClick={() => setModal(false)} className="btn-primary" style={{ marginTop:'1.5rem', border:'none', cursor:'pointer' }}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            <div>
              <label style={fLabel}>Event *</label>
              <select required style={fInput}>
                <option value="">— Select an event —</option>
                <option>Janmashtami Mahotsav — 24 Aug 2026</option>
                <option>Ram Navami Yatra — 17 Apr 2026</option>
                <option>Bhagwat Saptah — 5–11 Jun 2026</option>
                <option>Radhashtami Celebration — 18 Sep 2026</option>
                <option>Deepavali at the Dham — 20 Oct 2026</option>
                <option>Sunday Love Feast — Weekly</option>
                <option>Bhagavad Gita Course — Every Saturday</option>
              </select>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={fLabel}>First Name *</label>
                <input required style={fInput} type="text" placeholder="First name" />
              </div>
              <div>
                <label style={fLabel}>Last Name *</label>
                <input required style={fInput} type="text" placeholder="Last name" />
              </div>
            </div>
            <div>
              <label style={fLabel}>Email *</label>
              <input required style={fInput} type="email" placeholder="email@example.com" />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={fLabel}>Phone *</label>
                <input required style={fInput} type="tel" placeholder="+91 00000 00000" />
              </div>
              <div>
                <label style={fLabel}>No. of Attendees</label>
                <input style={fInput} type="number" placeholder="1" min="1" defaultValue="1" />
              </div>
            </div>
            <div>
              <label style={fLabel}>City / State</label>
              <input style={fInput} type="text" placeholder="e.g. Delhi, Uttar Pradesh" />
            </div>
            <div>
              <label style={fLabel}>Special Requests</label>
              <textarea style={{ ...fInput, minHeight:'75px', resize:'vertical' }} placeholder="Any dietary needs or special requirements..." />
            </div>
            <button type="submit" className="btn-primary" style={{ width:'100%', justifyContent:'center', border:'none', cursor:'pointer', marginTop:'.5rem' }}>
              📋 Complete Registration
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}
