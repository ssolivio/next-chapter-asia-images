"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { GREEN, field } from './ui';

const AUTH = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
function AccountEmail({ a, setUserEmail }) {
  const { user } = useUser();
  const e = user?.primaryEmailAddress?.emailAddress || '';
  useEffect(() => { if (e && a !== e) setUserEmail(e); }, [e, a, setUserEmail]);
  return null;
}

// "Email me this" box. Signed-in people get one button; everyone else types an email and gets a confirm link in the message.
export default function EmailGate({ kind, answers, heading, text, cta, doneText }) {
  const [email, setEmail] = useState('');
  const [trap, setTrap] = useState('');
  const [acct, setAcct] = useState('');
  const [state, setState] = useState('idle');
  const [err, setErr] = useState('');
  async function send(e) {
    e.preventDefault();
    const who = acct || email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(who)) { setErr('Enter a valid email address.'); return; }
    setErr(''); setState('sending');
    try {
      const res = await fetch('/api/report', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, answers, email: who, useAccount: !!acct, website: trap }) });
      setState(res.ok ? 'sent' : 'error');
      if (!res.ok) setErr('Something went wrong. Please try again.');
    } catch { setState('error'); setErr('Something went wrong. Please try again.'); }
  }
  return (
    <form onSubmit={send} style={{ border: '2px solid #D5DADC', borderRadius: 6, padding: '16px 18px', background: '#fff' }}>
      {AUTH && <AccountEmail a={acct} setUserEmail={setAcct} />}
      {state === 'sent' ? (
        <div role="status" aria-live="polite">
          <div className="serif" style={{ fontSize: 22, marginBottom: 4, color: GREEN }}>It is on its way.</div>
          <div>{doneText || 'We sent it to'} <b>{acct || email.trim()}</b>. Check your spam folder too. Press the green button in the email to confirm and finish your free account.</div>
        </div>
      ) : (
        <>
          <div className="serif" style={{ fontSize: 22, marginBottom: 2 }}>{heading}</div>
          <p style={{ color: '#4B586B', marginBottom: 12 }}>{text}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {acct ? <div style={{ flex: '1 1 220px', alignSelf: 'center' }}>We will send it to <b>{acct}</b>.</div>
              : <input type="email" aria-label="Email address" placeholder="name@email.com" value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} style={{ ...field, flex: '1 1 220px', minWidth: 0 }} />}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            <button disabled={state === 'sending'} style={{ background: GREEN, color: '#fff', fontWeight: 700, border: 0, borderRadius: 6, padding: '12px 22px', fontSize: 16, cursor: 'pointer', minHeight: 44 }}>{state === 'sending' ? 'Sending…' : cta}</button>
          </div>
          {err && <div role="alert" style={{ color: '#0A2C57', marginTop: 8 }}>{err}</div>}
          <div style={{ fontSize: 14, color: '#5B6678', marginTop: 10 }}>Free. Unsubscribe any time. We keep your answers so your tips fit you. See our <Link href="/privacy" style={{ color: '#0F3D73' }}>privacy page</Link>.</div>
        </>
      )}
    </form>
  );
}
