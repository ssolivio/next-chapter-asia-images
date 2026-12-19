"use client";
import { useState } from 'react';
export default function ContactForm({ defaultTopic, defaultMessage }) {
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    setState('sending');
    const f = Object.fromEntries(new FormData(e.target));
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'contact', ...f }) });
    setState(r.ok ? 'done' : 'error');
  }
  if (state === 'done') return (
    <div className="form" style={{ textAlign: 'center', padding: '40px 32px', gap: 8 }}>
      <div className="serif" style={{ fontSize: 26 }}>Thank you!</div>
      <p style={{ color: '#4B586B' }}>We got your message and will reply within one business day.</p>
    </div>
  );
  return (
    <form className="form" onSubmit={submit}>
      <div><label htmlFor="name">Your name</label><input id="name" name="name" required /></div>
      <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
      <div><label htmlFor="topic">What is this about?</label>
        <select id="topic" name="topic" defaultValue={defaultTopic || "I'm just looking"}>
          <option>I'm just looking</option><option>I've decided to go</option><option>I'm already there</option>
          <option>My parent is moving</option><option>Partnering with us</option><option>Something else</option>
        </select></div>
      <div><label htmlFor="message">Your message</label><textarea id="message" name="message" rows={5} required placeholder="How can we help?" defaultValue={defaultMessage || ''} /></div>
      <input name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />
      <div><button className="btn btn-red" style={{ padding: '15px 28px', minHeight: 52 }} disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send message'}</button></div>
      {state === 'error' && <p className="err">Something went wrong. Please try again or email us directly.</p>}
    </form>
  );
}
