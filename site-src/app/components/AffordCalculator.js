"use client";
import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { CITIES, DEFAULTS, compute, money } from '../../lib/afford';
import { GREEN, Opt, Q, grid, field } from './ui';

const AUTH = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
const TONE = {
  good: { bg: '#DCEEE5', fg: '#1D4A3D' },
  ok: { bg: '#F6E9C6', fg: '#5E4308' },
  tight: { bg: '#F6E9C6', fg: '#5E4308' },
  no: { bg: '#F5DDD3', fg: '#0A2C57' },
};

function AccountEmail({ a, setUserEmail }) {
  const { user } = useUser();
  const e = user?.primaryEmailAddress?.emailAddress || '';
  useEffect(() => { if (e && a !== e) setUserEmail(e); }, [e, a, setUserEmail]);
  return null;
}

export default function AffordCalculator() {
  const [a, setA] = useState(DEFAULTS);
  const [typed, setTyped] = useState('');
  const [note, setNote] = useState('');
  const [trap, setTrap] = useState('');
  const [acctEmail, setAcctEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [err, setErr] = useState('');
  const [step, setStep] = useState(0);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('nca-calc');
      if (raw) { localStorage.removeItem('nca-calc'); const saved = JSON.parse(raw); if (saved && typeof saved.inc === 'number') { setA({ ...DEFAULTS, ...saved }); setStep(99); } }
    } catch (e) {}
  }, []);
  const set = (k, v) => setA((p) => ({ ...p, [k]: v }));
  const r = useMemo(() => compute(a), [a]);
  const sent = state === 'sent';

  function setInc(n) { set('inc', Math.max(300, Math.min(30000, Math.round(n / 100) * 100))); }
  function pickCity() {
    const raw = typed.trim(), q = raw.toLowerCase();
    if (!q) return;
    const hit = Object.entries(CITIES).find(([, c]) => c.n.toLowerCase().startsWith(q) || q.startsWith(c.n.toLowerCase().split(' ')[0]));
    if (hit) { setA((p) => ({ ...p, city: hit[0], custom: '' })); setNote(''); return; }
    const name = raw.charAt(0).toUpperCase() + raw.slice(1);
    setA((p) => ({ ...p, city: 'custom', custom: name }));
    setNote(`We have not checked prices in ${name} yet, so this uses an average for the Philippines.`);
  }
  function travel(v) {
    setA((p) => {
      if (v === 'stay') return { ...p, sea: false, far: false, usa: 0 };
      if (v === 'sea') return { ...p, sea: !p.sea };
      if (v === 'far') return { ...p, far: !p.far };
      if (v === 'usa1') return { ...p, usa: p.usa === 1 ? 0 : 1 };
      return { ...p, usa: p.usa === 2 ? 0 : 2 };
    });
  }
  function keep() { try { localStorage.setItem('nca-calc', JSON.stringify(a)); } catch (e) {} }
  async function send(e) {
    e.preventDefault();
    const who = acctEmail;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(who)) { setErr('Enter a valid email address.'); return; }
    setErr(''); setState('sending');
    try {
      const res = await fetch('/api/report', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'calc', answers: a, email: who, useAccount: true, website: trap }) });
      setState(res.ok ? 'sent' : 'error');
      if (!res.ok) setErr('Something went wrong. Please try again.');
    } catch { setState('error'); setErr('Something went wrong. Please try again.'); }
  }

  const tone = TONE[r.tier];
  const trav = { stay: !r.a.sea && !r.a.far && r.a.usa === 0, sea: r.a.sea, far: r.a.far, usa1: r.a.usa === 1, usa2: r.a.usa === 2 };
  const maxRow = Math.max(...r.rows.map((x) => x[1]));

  const IDS = a.who === 1 ? ['who', 'inc', 'city', 'life', 'age', 'ptn', 'trav', 'dine'] : ['who', 'inc', 'city', 'life', 'age', 'trav', 'dine'];
  const total = IDS.length;
  const done = step >= total;
  const NUM = step + 1;
  const QS = {
    who: (
      <div><Q n={NUM}>Who is moving?</Q>
          <div style={grid(130)}><Opt on={a.who === 1} onClick={() => set('who', 1)}>Just me</Opt><Opt on={a.who === 2} onClick={() => set('who', 2)}>Two of us</Opt></div></div>
    ),
    inc: (
      <div><Q n={NUM}>Your monthly income (all sources)</Q>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <button type="button" aria-label="Lower income by 100 dollars" onClick={() => setInc(a.inc - 100)} style={{ ...field, width: 48, height: 44, padding: 0, cursor: 'pointer', fontSize: 22 }}>−</button>
            <span style={{ fontWeight: 600 }}>$</span>
            <input aria-label="Monthly income in dollars" inputMode="numeric" value={a.inc.toLocaleString('en-US')} onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ''), 10); if (n) set('inc', Math.min(30000, n)); }} onBlur={() => setInc(a.inc)} style={{ ...field, width: 120 }} />
            <button type="button" aria-label="Raise income by 100 dollars" onClick={() => setInc(a.inc + 100)} style={{ ...field, width: 48, height: 44, padding: 0, cursor: 'pointer', fontSize: 22 }}>+</button>
          </div>
          <input type="range" min="800" max="8000" step="100" value={Math.min(8000, Math.max(800, a.inc))} onChange={(e) => set('inc', +e.target.value)} aria-label="Monthly income slider" style={{ width: '100%', accentColor: GREEN }} />
          <div style={{ fontSize: 14, color: '#5B6678' }}>Social Security, pension, and savings you plan to spend each month</div></div>
    ),
    city: (
      <div><Q n={NUM}>Where would you like to live?</Q>
          <div style={grid(130)}>{Object.entries(CITIES).map(([id, c]) => (<Opt key={id} on={a.city === id} onClick={() => { setA((p) => ({ ...p, city: id, custom: '' })); setTyped(''); setNote(''); }}>{c.n}</Opt>))}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            <input aria-label="Another city in the Philippines" placeholder="Or type another city in the Philippines" value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); pickCity(); } }} style={{ ...field, flex: '1 1 240px', minWidth: 0 }} />
            <button type="button" onClick={pickCity} style={{ ...field, cursor: 'pointer', fontWeight: 600 }}>Use this city</button>
          </div>
          {note && <div style={{ fontSize: 14, color: '#5B6678', marginTop: 6 }}>{note}</div>}</div>
    ),
    life: (
      <div><Q n={NUM}>How do you want to live?</Q>
          <div style={grid(130)}>{['Simple', 'Comfortable', 'Very comfortable'].map((t, i) => (<Opt key={t} on={a.life === i} onClick={() => set('life', i)}>{t}</Opt>))}</div></div>
    ),
    age: (
      <div><Q n={NUM}>Your age and health</Q>
          <div style={{ fontSize: 14, color: '#5B6678', marginBottom: 6 }}>Your age (the older of you two, if there are two)</div>
          <div style={{ ...grid(130), marginBottom: 12 }}>{['Under 45', '45 to 54', '55 to 64', '65 to 74', '75 or older'].map((t, i) => (<Opt key={t} on={a.age === i} onClick={() => set('age', i)}>{t}</Opt>))}</div>
          <div style={{ fontSize: 14, color: '#5B6678', marginBottom: 6 }}>Your health</div>
          <div style={grid(210)}>{['No regular medicines', 'A few regular medicines', 'An ongoing condition that needs regular care'].map((t, i) => (<Opt key={t} on={a.hl === i} onClick={() => set('hl', i)}>{t}</Opt>))}</div>
          <div style={{ fontSize: 14, color: '#5B6678', marginTop: 6 }}>Medicare does not pay for care in the Philippines. <Link href="/guides/medicare-abroad" style={{ color: '#0F3D73', fontWeight: 600 }}>Read why</Link></div></div>
    ),
    ptn: (
      <div><Q n={NUM} sub="For example, a girlfriend, boyfriend, wife or husband you meet after you move. A partner adds to your monthly costs.">Do you plan to have a partner living with you in the Philippines?</Q>
            <div style={grid(130)}>{['No', 'Maybe, one day', 'Yes'].map((t, i) => (<Opt key={t} on={a.ptn === i} onClick={() => set('ptn', i)}>{t}</Opt>))}</div></div>
    ),
    trav: (
      <div><Q n={NUM} sub="Pick all that apply.">How often and where do you want to travel once you are there?</Q>
          <div style={grid(210)}>
            <Opt on={trav.stay} onClick={() => travel('stay')}>Mostly stay in the Philippines</Opt>
            <Opt on={trav.sea} onClick={() => travel('sea')}>A few trips a year to Vietnam, Thailand, Cambodia or Laos</Opt>
            <Opt on={trav.far} onClick={() => travel('far')}>A few trips a year to Hong Kong, Singapore, Japan, South Korea or Taiwan</Opt>
            <Opt on={trav.usa1} onClick={() => travel('usa1')}>Home to the USA once a year</Opt>
            <Opt on={trav.usa2} onClick={() => travel('usa2')}>Home to the USA two or more times a year</Opt>
          </div></div>
    ),
    dine: (
      <div><Q n={NUM}>How often do you want to eat out?</Q>
          <div style={grid(130)}>{['A few times a month', 'Once or twice a week', '3 to 4 times a week', 'Almost every day'].map((t, i) => (<Opt key={t} on={a.dine === i} onClick={() => set('dine', i)}>{t}</Opt>))}</div></div>
    ),
  };

  return (
    <div id="calculator-box" style={{ background: '#fff', borderRadius: 8, padding: '30px', boxShadow: '0 1px 0 rgba(15,30,54,.12)' }}>
      {AUTH && <AccountEmail a={acctEmail} setUserEmail={setAcctEmail} />}
      <h2 className="h2" style={{ margin: '0 0 6px' }}>Free calculator to estimate where you could afford to live in the Philippines</h2>
      <p style={{ color: '#4B586B', marginBottom: 20 }}>{done ? 'No sign-up needed to see your result.' : `${total} quick questions. It takes about a minute. See your result right away. No sign-up needed to see it.`}</p>

      {!done && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontWeight: 600, color: '#4B586B' }}>
            <span>Question {NUM} of {total}</span>
            {step > 0 && <button type="button" onClick={() => setStep(step - 1)} style={{ background: 'none', border: 0, color: '#0F3D73', fontWeight: 600, fontSize: 16, cursor: 'pointer', padding: '8px 0' }}>{'\u2190'} Back</button>}
          </div>
          <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={NUM} aria-label={`Question ${NUM} of ${total}`} style={{ background: '#E3E7E2', borderRadius: 6, height: 8, marginBottom: 22 }}><div style={{ width: `${Math.round((NUM / total) * 100)}%`, height: 8, borderRadius: 6, background: GREEN, transition: 'width .25s' }} /></div>
          <div style={{ minHeight: 150 }}>{QS[IDS[step]]}</div>
          <button type="button" onClick={() => setStep(step + 1)} style={{ marginTop: 24, background: GREEN, color: '#fff', fontWeight: 700, border: 0, borderRadius: 6, padding: '14px 28px', fontSize: 17, cursor: 'pointer', minHeight: 48 }}>{step === total - 1 ? 'See my result \u2192' : 'Next question \u2192'}</button>
        </div>
      )}

      {done && (
      <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 20px', marginBottom: 14 }}>
        <button type="button" onClick={() => setStep(total - 1)} style={{ background: 'none', border: 0, color: '#0F3D73', fontWeight: 600, fontSize: 16, cursor: 'pointer', padding: '8px 0' }}>{'\u2190'} Change my answers</button>
        <button type="button" onClick={() => { setA(DEFAULTS); setTyped(''); setNote(''); setStep(0); }} style={{ background: 'none', border: 0, color: '#0F3D73', fontWeight: 600, fontSize: 16, cursor: 'pointer', padding: '8px 0' }}>Start over</button>
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 1.5, color: '#5B6678', marginBottom: 8 }}>YOUR RESULT</div>
      <div role="status" aria-live="polite" style={{ background: tone.bg, color: tone.fg, borderRadius: 6, padding: '16px 18px', marginBottom: 8 }}>
        <div className="serif" style={{ fontSize: 24 }}>{r.title}</div>
        <div>{r.text}</div>
        <div style={{ fontWeight: 600, marginTop: 8 }}>{r.cushion}</div>
      </div>
      <div style={{ fontSize: 14, color: '#5B6678', marginBottom: 16 }}>{r.stress}{r.maybe ? ' ' + r.maybe : ''}</div>

      <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', marginBottom: 14 }}>
        <div style={{ background: '#EEF0EC', borderRadius: 6, padding: '12px 16px' }}><div style={{ fontSize: 14, color: '#5B6678' }}>Your income per month</div><div className="serif" style={{ fontSize: 26 }}>{money(a.inc)}</div></div>
        <div style={{ background: '#EEF0EC', borderRadius: 6, padding: '12px 16px' }}><div style={{ fontSize: 14, color: '#5B6678' }}>Likely cost per month in {r.cityName}</div><div className="serif" style={{ fontSize: 26 }}>{r.range}</div></div>
        <div style={{ background: '#EEF0EC', borderRadius: 6, padding: '12px 16px' }}><div style={{ fontSize: 14, color: '#5B6678' }}>One-time cost to get started</div><div className="serif" style={{ fontSize: 26 }}>{r.setup.replace('about ', '')}</div></div>
      </div>
      <div style={{ fontSize: 14, color: '#5B6678', marginBottom: 14 }}>The one-time cost covers flights, shipping your things, rental deposits, visa fees and settling in. Plan to have it in savings before you go.</div>

      <details style={{ marginBottom: 12, color: '#4B586B' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600, color: '#0F1E36' }}>See where the money goes</summary>
        <div style={{ marginTop: 8 }}>
          {r.rows.map(([label, v]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '7px 0', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 190px', color: '#4B586B' }}>{label}</div>
              <div style={{ flex: '2 1 120px', background: '#E3E7E2', borderRadius: 5, height: 9 }}><div style={{ width: `${Math.round((v / maxRow) * 100)}%`, height: 9, borderRadius: 5, background: GREEN }} /></div>
              <div style={{ flex: '0 0 70px', textAlign: 'right', fontWeight: 600 }}>{money(v)}</div>
            </div>
          ))}
        </div>
      </details>

      <details style={{ marginBottom: 20, color: '#4B586B' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600, color: '#0F1E36' }}>How we estimate this</summary>
        <p style={{ marginTop: 8, fontSize: 15 }}>We assume a one-bedroom apartment (a bigger one for two people is not included), no car, and average prices that are estimates, not quotes. Real costs vary, so we show a range of about 10% either way. Not included: a car or driver, household help, pets, and large medical bills. This is an estimate, not financial advice.</p>
      </details>

      {r.alts.length > 0 && (
        <div style={{ border: '2px solid #D5DADC', borderRadius: 6, padding: '14px 16px', marginBottom: 16 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Your budget would probably be {r.tightWord} in {r.cityName}.</div>
          <div style={{ marginBottom: 8 }}>One idea: try <b>{r.alts[0].n}</b>. {r.alts[0].why}</div>
          {sent ? (
            <div>
              <div style={{ color: '#4B586B' }}>More ideas for you:</div>
              {r.alts.slice(1, 3).map((x) => (<div key={x.id} style={{ marginTop: 4 }}><b>{x.n}</b>: about {money(x.save)} less per month. {x.why}</div>))}
            </div>
          ) : (<div style={{ color: '#4B586B' }}>2 more places that fit your budget, and what each would save you, come with your report. Create a free account below to see them.</div>)}
        </div>
      )}

      <div style={{ marginTop: 28, border: '2px solid #D5DADC', borderRadius: 6, padding: '16px 18px' }}>
        {sent ? (
          <div role="status" aria-live="polite">
            <div className="serif" style={{ fontSize: 22, marginBottom: 4, color: GREEN }}>Your report is on its way.</div>
            <div>We sent it to <b>{acctEmail}</b>. Check your spam folder too.</div>
          </div>
        ) : acctEmail ? (
          <form onSubmit={send}>
            <div className="serif" style={{ fontSize: 22, marginBottom: 2 }}>Want to keep this report?</div>
            <p style={{ color: '#4B586B', marginBottom: 12 }}>You are signed in. We will email this report to <b>{acctEmail}</b>, plus one useful tip a week for retiring well in the Philippines.</p>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            <button disabled={state === 'sending'} style={{ background: GREEN, color: '#fff', fontWeight: 700, border: 0, borderRadius: 6, padding: '12px 22px', fontSize: 16, cursor: 'pointer', minHeight: 44 }}>{state === 'sending' ? 'Sending\u2026' : 'Email me my report'}</button>
            {err && <div role="alert" style={{ color: '#0A2C57', marginTop: 8 }}>{err}</div>}
            <div style={{ fontSize: 14, color: '#5B6678', marginTop: 10 }}>Free. Unsubscribe any time. We keep your answers so your tips fit you. See our <Link href="/privacy" style={{ color: '#0F3D73' }}>privacy page</Link>.</div>
          </form>
        ) : (
          <div>
            <div className="serif" style={{ fontSize: 22, marginBottom: 2 }}>Want to keep this report?</div>
            <p style={{ color: '#4B586B', marginBottom: 12 }}>To save it and have it emailed to you, create a free account or sign in. Your answers will be waiting for you.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link href="/sign-up?redirect_url=%2F%23calculator" onClick={keep} style={{ background: GREEN, color: '#fff', fontWeight: 700, borderRadius: 6, padding: '12px 22px', fontSize: 16, minHeight: 44, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Create a free account</Link>
              <Link href="/sign-in?redirect_url=%2F%23calculator" onClick={keep} style={{ border: '2px solid #0F1E36', color: '#0F1E36', fontWeight: 700, borderRadius: 6, padding: '10px 22px', fontSize: 16, minHeight: 44, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>I have an account. Sign in</Link>
            </div>
            <div style={{ fontSize: 14, color: '#5B6678', marginTop: 10 }}>Free. Unsubscribe any time. We keep your answers so your tips fit you. See our <Link href="/privacy" style={{ color: '#0F3D73' }}>privacy page</Link>.</div>
          </div>
        )}
      </div>
      </>
      )}
      <p style={{ fontSize: 15, color: '#4B586B', marginTop: 16 }}>Other free tools you might be interested in: <Link href="/tools/visa-quiz" style={{ color: '#0F3D73', fontWeight: 600 }}>Which visa fits you?</Link> {'\u00b7'} <Link href="/tools/city-quiz" style={{ color: '#0F3D73', fontWeight: 600 }}>Cebu or Dumaguete?</Link> {'\u00b7'} <Link href="/tools/moving-checklist" style={{ color: '#0F3D73', fontWeight: 600 }}>Moving checklist builder</Link></p>
    </div>
  );
}
