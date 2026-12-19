'use client';
import { useState } from 'react';
import { PH_PATH, CITIES } from '../../lib/ph-map';

export default function PhMap() {
  const [id, setId] = useState('cebu');
  const cur = CITIES.find((c) => c.id === id);
  const order = [...CITIES.filter((c) => c.id !== id), cur];
  return (
    <div className="phmap">
      <div className="phmap-art">
        <svg viewBox="0 0 420 680" role="group" aria-label="Map of the Philippines with pins for popular retiree cities">
          <path className="ph-land" d={PH_PATH} />
          {order.map((c) => (
            <g key={c.id} className={'ph-pin' + (c.id === id ? ' on' : '')} transform={`translate(${c.x} ${c.y})`} tabIndex={0} role="button" aria-label={c.name} aria-pressed={c.id === id}
              onMouseEnter={() => setId(c.id)} onFocus={() => setId(c.id)} onClick={() => setId(c.id)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setId(c.id); } }}>
              <circle r="10" className="hit" />
              <circle r="13" className="halo" />
              <circle r="6" className="dot" />
              {c.id === id && <text className="ph-label" x={c.x > 260 ? -14 : 14} y="6" textAnchor={c.x > 260 ? 'end' : 'start'}>{c.name}</text>}
            </g>
          ))}
        </svg>
      </div>
      <div className="phmap-info">
        <h2 className="ph-h">Popular retiree destinations</h2>
        <p className="ph-help">Hover over a pin, or tap it, to read about the city.</p>
        <div className="ph-card" aria-live="polite">
          <div className="ph-name">{cur.name}</div>
          <p>{cur.d}</p>
        </div>
        <ul className="ph-list">
          {CITIES.map((c) => (
            <li key={c.id}><button type="button" className={c.id === id ? 'on' : ''} onClick={() => setId(c.id)} onMouseEnter={() => setId(c.id)}>{c.name}</button></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
