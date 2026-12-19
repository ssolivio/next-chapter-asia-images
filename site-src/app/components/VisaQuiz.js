"use client";
import { useState } from 'react';
import { Opt, Q, grid } from './ui';
import EmailGate from './EmailGate';
import { visaResult, VISA_NOTE } from '../../lib/quiz';

const QS = [
  ['How old are you?', 'age', ['Under 40', '40 to 49', '50 or older'], 150],
  ['Who is applying?', 'group', ['Just me', 'Me and my family'], 150],
  ['How much lifetime pension or Social Security do you get each month?', 'pension', ['Under $800', '$800 to $999', '$1,000 or more'], 150],
  ['Do any of these describe you?', 'special', ['None of these', 'I am a former Filipino citizen', 'I am a retired diplomat, retired military or a high achiever'], 200],
];
const TONE = { good: ['#DCEEE5', '#1D4A3D'], ok: ['#F6E9C6', '#5E4308'] };

export default function VisaQuiz() {
  const [a, setA] = useState({});
  const done = QS.every(([, k]) => a[k] !== undefined);
  const r = done ? visaResult(a) : null;
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      {QS.map(([q, k, opts, min], i) => (
        <div key={k}><Q n={i + 1}>{q}</Q>
          <div style={grid(min)}>{opts.map((t, j) => (<Opt key={t} on={a[k] === j} onClick={() => setA((p) => ({ ...p, [k]: j }))}>{t}</Opt>))}</div></div>
      ))}
      {r && (
        <>
          <div role="status" aria-live="polite" style={{ background: TONE[r.tone][0], color: TONE[r.tone][1], borderRadius: 6, padding: '16px 18px' }}>
            <div className="serif" style={{ fontSize: 24, marginBottom: 6 }}>{r.title}</div>
            {r.lines.map((l) => (<p key={l} style={{ marginTop: 6 }}>{l}</p>))}
            <p style={{ fontSize: 14, marginTop: 10 }}>{VISA_NOTE}</p>
          </div>
          <EmailGate kind="visa" answers={a} heading="Want this answer by email?" text="Create a free account and we will email you this answer, plus one useful tip a week for retiring well in the Philippines." cta="Email me my answer" />
        </>
      )}
    </div>
  );
}
