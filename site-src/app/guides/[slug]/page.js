import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getGuide, getGuides } from '../../../lib/guides';
import GuideCarousel from '../../components/GuideCarousel';
import { CALL_URL } from '../../../lib/config';
const PHOTOS = ['retirement-visa-philippines', 'medicare-abroad', 'cebu-or-dumaguete-costs', 'moving-money-abroad', 'renting-first-philippines', 'us-taxes-living-abroad', 'cebu-or-dumaguete-which-city', 'health-insurance-abroad', 'sri-lanka-retirement-visa'];
export const revalidate = 300;

export async function generateMetadata({ params }) {
  const g = await getGuide((await params).slug);
  return g ? { title: g.title, description: g.summary } : {};
}

export default async function Guide({ params }) {
  const g = await getGuide((await params).slug);
  if (!g) notFound();
  const faq = g.faq || [];
  const others = (await getGuides()).filter((x) => x.slug !== g.slug);
  const mid = Math.ceil(g.body.length / 2) - 1;
  const callCard = (
    <div className="card" style={{ margin: '32px 0' }}>
      <h3>Questions about your move?</h3>
      <p style={{ margin: '8px 0 16px', color: 'var(--muted)' }}>A free 20-minute video call. Tell us your goals.</p>
      <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-red">Book a free 20-minute call</a>
    </div>
  );
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.summary, publisher: { '@type': 'Organization', name: 'Next Chapter Asia' } }];
  if (faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  return (
    <article className="guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '0 0 20px' }}>
        <Link href="/guides" style={{ fontWeight: 600 }}>← All guides</Link>
        <div className="pill pill-soon">{g.category}</div>
      </div>
      <h1>{g.title}</h1>
      <p style={{ fontSize: 21, color: 'var(--muted)', margin: '0 0 24px' }}>{g.summary}</p>
      {PHOTOS.includes(g.slug) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/guides/${g.slug}.webp`} alt={g.title} width="1200" height="675" style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block', margin: '0 0 28px' }} />
      )}
      {g.quick && g.quick.length > 0 && (
        <div style={{ background: '#E3E7E2', borderRadius: 8, padding: '22px 26px', margin: '0 0 12px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 2, color: '#0F3D73', marginBottom: 8 }}>THE SHORT ANSWER</div>
          <ul style={{ margin: 0, paddingLeft: 22, lineHeight: 1.8 }}>{g.quick.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      )}
      {g.body.map((s, i) => (
        <div key={i}>
          {s.h && <h2>{s.h}</h2>}
          {s.p && <p>{s.p}</p>}
          {s.list && <ul style={{ paddingLeft: 22, lineHeight: 1.8, margin: '0 0 16px' }}>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          {i === mid && callCard}
        </div>
      ))}
      {faq.length > 0 && (<>
        <h2>Common questions</h2>
        {faq.map((f) => (<div key={f.q}><h3 style={{ fontSize: 20, margin: '18px 0 6px' }}>{f.q}</h3><p>{f.a}</p></div>))}
      </>)}
      {g.sources && g.sources.length > 0 && (<>
        <h2>Where this comes from</h2>
        <ul style={{ paddingLeft: 22, lineHeight: 1.8 }}>{g.sources.map((x) => <li key={x.u}><a href={x.u} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{x.t}</a></li>)}</ul>
      </>)}
      <p style={{ fontSize: 16, color: 'var(--muted)', marginTop: 24 }}>This guide is general information, not legal, tax or medical advice. Rules change, so check with the official office or a licensed professional before you act.</p>
      {others.length > 0 && (
        <GuideCarousel title="More guides you might like">
            {others.map((o) => (
              <Link key={o.slug} href={`/guides/${o.slug}`} style={{ flex: '0 0 260px', scrollSnapAlign: 'start', background: '#fff', borderRadius: 8, overflow: 'hidden', textDecoration: 'none' }}>
                {PHOTOS.includes(o.slug) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/guides/${o.slug}.webp`} alt="" loading="lazy" width="1200" height="675" style={{ width: '100%', height: 'auto', display: 'block' }} />
                )}
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, color: '#0F3D73', textTransform: 'uppercase' }}>{o.category}</div>
                  <div style={{ fontWeight: 600, fontSize: 17, lineHeight: 1.3, marginTop: 6, color: 'var(--ink, #0F1E36)' }}>{o.title}</div>
                </div>
              </Link>
            ))}
        </GuideCarousel>
      )}
    </article>
  );
}
