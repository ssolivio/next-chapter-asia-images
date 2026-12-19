"use client";
import { useState } from 'react';
import Link from 'next/link';
import { FLOWS, buildChecklist } from '../../lib/onboarding';

const MUTED = '#4B586B';
const LINK = '#0F3D73';

function Field({ f, value, onChange }) {
  const id = 'f-' + f.name.replace(/[^a-z0-9]+/gi, '-');
  if (f.type === 'radio') {
    return (
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'grid', gap: 10 }}>
        <legend style={{ fontFamily: 'Instrument Serif, Georgia, serif', fontSize: 17, marginBottom: 8 }}>{f.name}</legend>
        {f.options.map((o) => (
          <label key={o} style={{ display: 'flex', gap: 12, alignItems: 'center', fontFamily: 'inherit', fontSize: 17, background: value === o ? '#FFF3DD' : '#fff', border: '2px solid ' + (value === o ? '#0F3D73' : '#B9C2C8'), borderRadius: 6, padding: '14px 16px', margin: 0, cursor: 'pointer' }}>
            <input type="radio" name={id} checked={value === o} onChange={() => onChange(o)} style={{ width: 22, height: 22, margin: 0 }} />
            <span>{o}</span>
          </label>
        ))}
      </fieldset>
    );
  }
  return (
    <div>
      <label htmlFor={id}>{f.name}</label>
      {f.type === 'select' ? (
        <select id={id} value={value || ''} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>Choose one</option>
          {f.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : f.type === 'textarea' ? (
        <textarea id={id} rows={3} value={value || ''} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} value={value || ''} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

function Plan({ values }) {
  const { list, note } = buildChecklist(values);
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {list.map((it, i) => (
        <Link key={it.t} href={it.href} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', background: '#FFFFFF', borderRadius: 8, padding: '16px 18px', textDecoration: 'none' }}>
          <span className="serif" style={{ fontSize: 30, color: '#0F3D73', lineHeight: 1 }}>{i + 1}</span>
          <span><b style={{ display: 'block' }}>{it.t}</b><span style={{ color: MUTED, fontSize: 16 }}>{it.d}</span></span>
        </Link>
      ))}
      {note && <p style={{ color: MUTED }}>{note}</p>}
      <p style={{ color: MUTED }}>We will email your full plan within one business day.</p>
    </div>
  );
}

function Sample() {
  return (
    <div style={{ background: '#FFFFFF', borderRadius: 8, padding: '16px 18px', marginTop: 8 }}>
      <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: '#5B6678' }}>SAMPLE WEEKLY UPDATE</div>
      <p style={{ marginTop: 6 }}>Mom had a good week. She walked to the market and had coffee with a neighbor. Next: dentist visit on Friday.</p>
    </div>
  );
}

function Links({ signUpHref }) {
  const row = { display: 'block', background: '#FFFFFF', borderRadius: 8, padding: '16px 18px', textDecoration: 'none', fontWeight: 600, color: LINK };
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <a href="https://calendly.com/hello-nextchapterasia/free-welcome-call" target="_blank" rel="noopener noreferrer" style={row}>Book a free 20-minute call</a>
      <Link href="/guides" style={row}>Read the starter guides</Link>
      {signUpHref && <Link href={signUpHref} style={row}>Create your account to see your plan any time</Link>}
      <p style={{ color: MUTED }}>You can cancel any time. Just write to us.</p>
    </div>
  );
}

export default function Onboarding({ flow, plan, name, email, signUpHref }) {
  const def = FLOWS[flow];
  const [i, setI] = useState(0);
  const [v, setV] = useState({});
  const [state, setState] = useState('idle');
  const step = def.steps[i];
  const last = i === def.steps.length - 1;
  const [done, setDone] = useState(false);
  const missing = (step.fields || []).some((f) => f.required && !v[f.name]);

  async function send() {
    setState('sending');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'onboarding', email, name, topic: 'New member: ' + plan, fields: { Plan: plan, ...v } }) });
      setState(r.ok ? 'sent' : 'error');
      return r.ok;
    } catch { setState('error'); return false; }
  }
  async function next() {
    if (i === def.submitAt) { const ok = await send(); if (!ok) return; }
    if (last) setDone(true); else setI(i + 1);
  }

  if (done) return (
    <div className="form" style={{ textAlign: 'center', gap: 12 }}>
      <h2 className="serif" style={{ fontSize: 28 }}>All set. Thank you.</h2>
      <p style={{ color: MUTED }}>We will write to you within one business day to start the weekly check-ins.</p>
      {signUpHref && <div><Link href={signUpHref} className="btn btn-red">Create your account</Link></div>}
    </div>
  );

  return (
    <div className="form" aria-live="polite">
      <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 1.5, color: '#5B6678' }}>STEP {i + 1} OF {def.steps.length}</div>
      <h2 className="serif" style={{ fontSize: 28, lineHeight: 1.15 }}>{step.title}</h2>
      {step.intro && <p style={{ color: MUTED }}>{step.intro}</p>}
      {(step.fields || []).map((f) => <Field key={f.name} f={f} value={v[f.name]} onChange={(x) => setV({ ...v, [f.name]: x })} />)}
      {step.kind === 'plan' && <Plan values={v} />}
      {step.kind === 'start' && <Links signUpHref={signUpHref} />}
      {step.kind === 'helper' && <Sample />}
      {state === 'error' && <p className="err">Something went wrong. Please try again.</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
        {!(flow === 'membership' && last) && (
          <button type="button" className="btn btn-red" onClick={next} disabled={missing || state === 'sending'} style={{ minHeight: 52 }}>
            {state === 'sending' ? 'One moment...' : last ? 'Send to us' : 'Next'}
          </button>
        )}
        {i > 0 && <button type="button" className="linkbtn" onClick={() => setI(i - 1)}>Back</button>}
      </div>
    </div>
  );
}
