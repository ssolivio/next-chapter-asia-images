"use client";
import { useState } from 'react';
import Link from 'next/link';

const field = { flex: '1 1 240px', minWidth: 0, width: 'auto', padding: '14px 16px' };

export default function Waitlist({ country }) {
  const [email, setEmail] = useState('');
  const [news, setNews] = useState(false);
  const [state, setState] = useState('idle');
  const [website, setWebsite] = useState('');

  async function submit(e) {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'waitlist', email, country, marketing: news, website }) });
      setState(r.ok ? 'done' : 'error');
    } catch { setState('error'); }
  }

  if (state === 'done') {
    return (
      <div style={{ background: '#E3E7E2', borderRadius: 8, padding: '28px 32px' }}>
        <h3 style={{ fontSize: 24, margin: '0 0 8px' }}>You are on the {country} list.</h3>
        <p style={{ color: '#4B586B', margin: '0 0 16px' }}>We will email you when we open in {country}. While you wait:</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link href="/guides" className="btn">Read our guides</Link>
          <Link href="/countries/philippines" className="btn" style={{ background: 'transparent', color: '#0F1E36', border: '2px solid #0F1E36', padding: '14px 24px' }}>See the Philippines, open now</Link>
        </div>
      </div>
    );
  }
  return (
    <div style={{ background: '#E3E7E2', borderRadius: 8, padding: '28px 32px' }}>
      <h3 style={{ fontSize: 24, margin: '0 0 4px' }}>Join the {country} waitlist</h3>
      <p style={{ color: '#4B586B', margin: '0 0 14px' }}>We will email you once, when we open.</p>
      <form onSubmit={submit} style={{ display: 'grid', gap: 12, maxWidth: 560 }}>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} aria-hidden="true" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <input type="email" required placeholder="Your email" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
          <button className="btn btn-red" disabled={state === 'sending'}>Join the waitlist</button>
        </div>
        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 16, color: '#4B586B', cursor: 'pointer' }}>
          <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} style={{ width: 22, height: 22, flex: '0 0 auto', marginTop: 2 }} />
          <span>Also send me the free monthly newsletter. You can unsubscribe at any time.</span>
        </label>
        {state === 'error' && <p className="err">Something went wrong. Please try again.</p>}
      </form>
    </div>
  );
}
