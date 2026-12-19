"use client";
export const GREEN = '#2F6B5E';
export const field = { border: '2px solid #D5DADC', borderRadius: 6, padding: '10px 14px', background: '#fff', fontSize: 16, color: '#0F1E36' };
export const grid = (min) => ({ display: 'grid', gap: 8, gridTemplateColumns: `repeat(auto-fill,minmax(${min}px,1fr))` });
export function Opt({ on, children, ...p }) {
  return (
    <button type="button" {...p} aria-pressed={on} style={{ minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '8px 12px', lineHeight: 1.25, fontSize: 15, fontWeight: 500, cursor: 'pointer', borderRadius: 6, border: '2px solid ' + (on ? '#0F1E36' : '#D5DADC'), background: on ? '#0F1E36' : '#fff', color: on ? '#EEF0EC' : '#0F1E36' }}>{children}</button>
  );
}
export const Q = ({ n, children, sub }) => (
  <div>
    <div style={{ fontWeight: 600, marginBottom: sub ? 2 : 8 }}>{n}. {children}</div>
    {sub && <div style={{ fontSize: 14, color: '#5B6678', marginBottom: 8 }}>{sub}</div>}
  </div>
);
// A checklist box: press to cycle empty -> tick -> cross -> empty.
export function MarkBox({ mark, onChange, label }) {
  const next = (mark + 1) % 3;
  return (
    <button type="button" onClick={() => onChange(next)} aria-label={`${label}. ${['Not done', 'Done', 'Marked with an X'][mark]}. Press to change.`}
      style={{ flex: '0 0 30px', width: 30, height: 30, borderRadius: 6, border: '2px solid #0F1E36', background: '#fff', cursor: 'pointer', fontSize: 20, lineHeight: 1, fontWeight: 700, color: mark === 1 ? GREEN : '#B3261E', padding: 0 }}>
      {mark === 1 ? '✓' : mark === 2 ? '✗' : ''}
    </button>
  );
}
