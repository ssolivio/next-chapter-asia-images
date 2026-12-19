"use client";
import { useState, useEffect } from 'react';
import { MarkBox } from './ui';
import EmailGate from './EmailGate';
import { LISTS } from '../../lib/checklists';

function Board({ list, open }) {
  const [marks, setMarks] = useState(list.items.map(() => 0));
  const key = 'nca-marks-' + list.id;
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(key) || 'null'); if (Array.isArray(s) && s.length === list.items.length) setMarks(s); } catch {} }, [key, list.items.length]);
  function change(i, m) { setMarks((p) => { const n = p.map((x, k) => (k === i ? m : x)); try { localStorage.setItem(key, JSON.stringify(n)); } catch {} return n; }); }
  const done = marks.filter((m) => m === 1).length;
  return (
    <details className="card" open={open}>
      <summary style={{ cursor: 'pointer', listStyle: 'none' }}>
        <h3 style={{ display: 'inline' }}>{list.title}</h3>
        <div style={{ color: 'var(--muted)', marginTop: 4 }}>{list.blurb}</div>
      </summary>
      <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, display: 'grid', gap: 12 }}>
        {list.items.map((t, i) => (
          <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <MarkBox mark={marks[i]} label={t} onChange={(m) => change(i, m)} />
            <span style={{ paddingTop: 3 }}>{t}</span>
          </li>
        ))}
      </ul>
      <p style={{ fontSize: 14, color: '#5B6678', margin: '14px 0' }}>{done} of {list.items.length} ticked. Press a box to tick it, press again for an X, and again to clear it.</p>
      <EmailGate kind="checklist" answers={{ id: list.id, marks }} heading="Want a printable copy?" text="Create a free account and we will email you this checklist as a PDF you can print, plus one useful tip a week for retiring well in the Philippines." cta="Email me the PDF" />
    </details>
  );
}
export default function ChecklistBoard() {
  return (<div style={{ display: 'grid', gap: 14 }}>{LISTS.map((l, i) => (<Board key={l.id} list={l} open={i === 0} />))}</div>);
}
