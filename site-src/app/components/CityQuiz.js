"use client";
import { useState } from 'react';
import { Opt, Q, grid } from './ui';
import EmailGate from './EmailGate';
import { CITY_QS, cityResult } from '../../lib/quiz';

export default function CityQuiz() {
  const [a, setA] = useState(Array(CITY_QS.length).fill(-1));
  const done = a.every((x) => x >= 0);
  const r = done ? cityResult(a) : null;
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      {CITY_QS.map(([q, opts], i) => (
        <div key={q}><Q n={i + 1}>{q}</Q>
          <div style={grid(200)}>{opts.map((t, j) => (<Opt key={t} on={a[i] === j} onClick={() => setA((p) => p.map((x, k) => (k === i ? j : x)))}>{t}</Opt>))}</div></div>
      ))}
      {r && (
        <>
          <div role="status" aria-live="polite" style={{ background: '#DCEEE5', color: '#1D4A3D', borderRadius: 6, padding: '16px 18px' }}>
            <div className="serif" style={{ fontSize: 24, marginBottom: 6 }}>{r.title}</div>
            <p>{r.text}</p>
            <p style={{ marginTop: 8 }}><b>Cebu:</b> {r.cebu.join(' · ')}<br /><b>Dumaguete:</b> {r.dum.join(' · ')}</p>
          </div>
          <EmailGate kind="city" answers={{ picks: a }} heading="Want this answer by email?" text="Create a free account and we will email you this answer, plus one useful tip a week for retiring well in the Philippines." cta="Email me my answer" />
        </>
      )}
    </div>
  );
}
