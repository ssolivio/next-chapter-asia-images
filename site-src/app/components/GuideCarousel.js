'use client';
import { useRef } from 'react';

const btn = { width: 44, height: 44, borderRadius: 999, border: '2px solid #0F1E36', background: '#fff', color: '#0F1E36', fontSize: 22, lineHeight: 1, cursor: 'pointer' };

export default function GuideCarousel({ title, children }) {
  const ref = useRef(null);
  const go = (d) => ref.current && ref.current.scrollBy({ left: d * 276, behavior: 'smooth' });
  return (
    <section style={{ marginTop: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '0 0 14px' }}>
        <h2 style={{ margin: 0 }}>{title}</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" aria-label="Previous guides" onClick={() => go(-1)} style={btn}>←</button>
          <button type="button" aria-label="More guides" onClick={() => go(1)} style={btn}>→</button>
        </div>
      </div>
      <div ref={ref} style={{ display: 'flex', gap: 16, overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: 12 }}>
        {children}
      </div>
    </section>
  );
}
