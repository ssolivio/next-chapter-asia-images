"use client";
import { useState, useMemo } from 'react';
import { field, MarkBox } from './ui';
import EmailGate from './EmailGate';
import { MOVE_TASKS, validMoveDate, datedTasks } from '../../lib/checklists';

export default function MoveChecklist() {
  const [date, setDate] = useState('');
  const [marks, setMarks] = useState({});
  const move = validMoveDate(date);
  const tasks = useMemo(() => (move ? datedTasks(move) : []), [date]); // eslint-disable-line react-hooks/exhaustive-deps
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div>
        <label htmlFor="mdate" style={{ fontFamily: 'Hanken Grotesk, system-ui, sans-serif', fontWeight: 600, fontSize: 17 }}>When do you plan to move?</label>
        <input id="mdate" type="date" min={today} value={date} onChange={(e) => { setDate(e.target.value); setMarks({}); }} style={{ ...field, maxWidth: 240 }} />
        {date && !move && <div role="alert" style={{ color: '#0A2C57', marginTop: 6 }}>Pick a date from today up to three years from now.</div>}
      </div>
      {move && (
        <>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
            {tasks.map((t, i) => (
              <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: '#fff', borderRadius: 6, padding: '12px 16px', opacity: t.late && !marks[i] ? 0.7 : 1 }}>
                <MarkBox mark={marks[i] || 0} label={`${t.date}: ${t.text}`} onChange={(m) => setMarks((p) => ({ ...p, [i]: m }))} />
                <div><b>{t.date}</b>{t.late ? ' (already passed: do this as soon as you can)' : ''}<div>{t.text}</div></div>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 14, color: '#5B6678' }}>These dates are a guide. Rules and times change, so check each step.</p>
          <EmailGate kind="timeline" answers={{ date, marks: MOVE_TASKS.map((_, i) => marks[i] || 0) }} heading="Want a printable copy?" text="Create a free account and we will email you this list as a PDF you can print, plus one useful tip a week for retiring well in the Philippines." cta="Email me the PDF" />
        </>
      )}
    </div>
  );
}
