"use client";
import { useState } from 'react';
const field = { flex: '1 1 200px', minWidth: 0, width: 'auto', padding: '14px 16px' };
const btn = { border: 0, borderRadius: 6, padding: '14px 24px', fontWeight: 600, fontSize: 16, minHeight: 48, cursor: 'pointer', color: '#fff' };
export default function CountryVote() {
  const [step, setStep] = useState('register');
  const [email, setEmail] = useState('');
  const [vote, setVote] = useState('');
  const [err, setErr] = useState('');
  async function post(body) {
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return r.ok;
  }
  async function register(e) { e.preventDefault(); setErr(''); (await post({ kind: 'register', email })) ? setStep('vote') : setErr('Please try again.'); }
  async function send(e) { e.preventDefault(); setErr(''); (await post({ kind: 'vote', email, country: vote })) ? setStep('sent') : setErr('Please try again.'); }
  return (
    <div style={{ background: '#E3E7E2', borderRadius: 8, padding: '28px 32px', display: 'flex', flexWrap: 'wrap', gap: '16px 40px', alignItems: 'center' }}>
      <div style={{ flex: '1 1 280px', minWidth: 0 }}>
        <h3 style={{ fontSize: 22, margin: '0 0 4px' }}>Which country should open next?</h3>
        <div style={{ fontSize: 16, color: '#4B586B' }}>Tell us. Members' votes help us choose.</div>
      </div>
      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
        {step === 'register' && (<>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>First, your email.</div>
          <form onSubmit={register} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <input type="email" required placeholder="Your email" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
            <button style={{ ...btn, background: '#0F1E36', color: '#EEF0EC' }}>Register</button>
          </form></>)}
        {step === 'vote' && (<>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>You are in. What country would you like?</div>
          <form onSubmit={send} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <input required placeholder="Type a country" aria-label="Country you would like next" value={vote} onChange={(e) => setVote(e.target.value)} style={field} />
            <button style={{ ...btn, background: '#0F3D73', padding: '14px 28px' }}>Send</button>
          </form></>)}
        {step === 'sent' && <div style={{ fontSize: 17, fontWeight: 600, color: '#2F6B5E' }}>Thank you. We will email you when we choose.</div>}
        {err && <p className="err" style={{ marginTop: 8 }}>{err}</p>}
      </div>
    </div>
  );
}
