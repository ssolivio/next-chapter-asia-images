"use client";
import { useState } from 'react';
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    setState('sending');
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'newsletter', email }) });
    setState(r.ok ? 'done' : 'error');
  }
  if (state === 'done') return <p style={{ color: '#9be3bd', fontWeight: 600 }}>Thank you! You are on the list.</p>;
  return (
    <form onSubmit={submit} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, maxWidth: 460 }}>
      <input type="email" required placeholder="Your email" aria-label="Your email for the newsletter" value={email} onChange={(e) => setEmail(e.target.value)} style={{ flex: '1 1 180px', minWidth: 0, width: 'auto', border: 0, borderRadius: 6, padding: '14px 16px', background: '#EEF0EC' }} />
      <button disabled={state === 'sending'} style={{ background: '#E8B468', color: '#0F1E36', border: 0, padding: '14px 22px', borderRadius: 6, fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Sign up for the newsletter</button>
      {state === 'error' && <span style={{ color: '#ffb4ab', flexBasis: '100%' }}>Something went wrong. Please try again.</span>}
    </form>
  );
}
