import Link from 'next/link';
import { getGuides, GUIDE_PHOTOS } from '../../lib/guides';
import { PILOT_PROMO } from '../../lib/content';
export const metadata = { title: 'Guides', description: 'Simple guides on visas, insurance, money and housing for retirees moving to Asia.' };

const CATS = [['all', 'All', null], ['visas', 'Visas', /visa/i], ['health', 'Health and insurance', /health|insur/i], ['money', 'Money and taxes', /money|tax/i], ['housing', 'Housing', /hous|rent/i], ['costs', 'Costs', /cost/i]];

export default async function Guides({ searchParams }) {
  const all = await getGuides();
  const q = (await searchParams) || {};
  const cur = CATS.find((c) => c[0] === q.category) || CATS[0];
  const guides = cur[2] ? all.filter((g) => cur[2].test(g.category || '')) : all;
  return (
    <section><div className="wrap">
      <h1 className="sec-title">Guides</h1>
      <p className="sec-sub" style={{ marginBottom: 20 }}>Plain answers to the questions people ask before they move.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
        {CATS.map(([k, label]) => (
          <Link key={k} href={k === 'all' ? '/guides' : `/guides?category=${k}`} style={{ textDecoration: 'none', fontWeight: 600, fontSize: 15, padding: '9px 16px', borderRadius: 999, background: k === cur[0] ? '#0F1E36' : '#fff', color: k === cur[0] ? '#EEF0EC' : '#0F1E36' }}>{label}</Link>
        ))}
      </div>
      {guides.length === 0 && <p style={{ color: 'var(--muted)' }}>No guides here yet. Check back soon, or <Link href="/#contact" style={{ fontWeight: 600 }}>ask us</Link>.</p>}
      <div className="grid g3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="card" style={{ textDecoration: 'none', padding: 0, overflow: 'hidden' }}>
            {GUIDE_PHOTOS.includes(g.slug) && <img src={`/guides/${g.slug}.webp`} alt="" loading="lazy" width="1200" height="675" style={{ width: '100%', height: 'auto', display: 'block' }} />}
            <div style={{ padding: 24 }}>
            <div className="pill pill-soon" style={{ marginBottom: 12 }}>{g.category}</div>
            <h3>{g.title}</h3>
            <p style={{ color: 'var(--muted)', marginTop: 8 }}>{g.summary}</p>
            </div>
          </Link>
        ))}
      </div>
      <Link href={PILOT_PROMO.href} className="card" style={{ textDecoration: 'none', display: 'block', marginTop: 28 }}>
        <h3>{PILOT_PROMO.t}</h3>
        <p style={{ color: 'var(--muted)', marginTop: 8 }}>{PILOT_PROMO.d}</p>
        <span style={{ display: 'inline-block', marginTop: 12, fontWeight: 600, color: '#0F3D73' }}>{PILOT_PROMO.cta}</span>
      </Link>
    </div></section>
  );
}
