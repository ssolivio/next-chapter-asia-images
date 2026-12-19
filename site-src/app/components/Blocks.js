import Link from 'next/link';
import CheckoutButton from './CheckoutButton';
import CountryVote from './CountryVote';
import Waitlist from './Waitlist';
import ContactForm from './ContactForm';

const MUTED = '#4B586B';
const LINK = '#0F3D73';
const card = { background: '#fff', borderRadius: 8, padding: 24, textDecoration: 'none', display: 'block', scrollMarginTop: 90 };

function Cards({ s }) {
  return (
    <div className={`grid ${s.cols === 2 ? 'g2' : 'g3'}`} style={{ gap: 16 }}>
      {s.items.map((it, i) => {
        const inner = (<>
          {s.type === 'steps' && <div className="serif" style={{ fontSize: 32, color: '#0F3D73', lineHeight: 1, marginBottom: 8 }}>{i + 1}</div>}
          <h3 style={{ fontSize: 21, lineHeight: 1.2, margin: '0 0 6px' }}>{it.e && <span aria-hidden="true" style={{ marginRight: 10 }}>{it.e}</span>}{it.t}</h3>
          {it.d && <p style={{ fontSize: 16, color: MUTED }}>{it.d}</p>}
          {it.href && it.cta && <span style={{ display: 'inline-block', marginTop: 12, fontWeight: 600, color: LINK }}>{it.cta}</span>}
        </>);
        return it.href ? <Link key={i} id={it.id} href={it.href} style={card}>{inner}</Link> : <div key={i} id={it.id} style={card}>{inner}</div>;
      })}
    </div>
  );
}

function Plans({ s }) {
  return (
    <div className={`grid ${s.items.length === 2 ? 'g2' : 'g3'}`} style={{ gap: 16 }}>
      {s.items.map((p) => (
        <div key={p.t} id={p.id} style={{ ...card, padding: 28, border: p.featured ? '3px solid #E8B468' : '3px solid transparent', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {p.featured && <span style={{ alignSelf: 'flex-start', background: '#E8B468', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>MOST CHOSEN</span>}
          <h3 style={{ fontSize: 26 }}>{p.t}</h3>
          {p.price && <div style={{ fontWeight: 600, color: '#2F6B5E' }}>{p.price}</div>}
          <p style={{ color: MUTED }}>{p.d}</p>
          <ul style={{ margin: 0, paddingLeft: 22, lineHeight: 1.8, color: MUTED, flex: 1 }}>{p.list.map((x) => <li key={x}>{x}</li>)}</ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {p.href ? <Link href={p.href} className="btn btn-red">{p.label}</Link> : <CheckoutButton id={p.checkout} label={p.label} />}
            {p.checkout2 && <CheckoutButton id={p.checkout2} label={p.label2} className="btn" />}
          </div>
        </div>
      ))}
    </div>
  );
}

function Stages({ s }) {
  return (
    <div className="grid g4" style={{ gap: 16 }}>
      {s.items.map(([t, links], i) => (
        <div key={t} style={{ background: '#fff', borderRadius: 8, padding: 24 }}>
          <div className="serif" style={{ fontSize: 32, color: '#0F3D73', lineHeight: 1 }}>{i + 1}</div>
          <div style={{ fontWeight: 600, margin: '8px 0 6px' }}>{t}</div>
          <ul style={{ margin: 0, paddingLeft: 22, fontSize: 16, lineHeight: 1.8 }}>
            {links.map(([l, h]) => <li key={l}><Link href={h} style={{ color: MUTED }}>{l}</Link></li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Progress({ s }) {
  const n = s.items.length;
  return (
    <div className={`grid g${n}`} style={{ gap: 16 }}>
      {s.items.map((it, i) => (
        <div key={it.t} style={{ ...card, padding: 22 }}>
          <div style={{ display: 'flex', gap: 4, marginBottom: 12 }} aria-hidden="true">
            {s.items.map((_, j) => <span key={j} style={{ flex: 1, height: 8, borderRadius: 4, background: j <= i ? '#2F6B5E' : '#D5DADC' }} />)}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1.5, color: '#2F6B5E' }}>STEP {i + 1} OF {n}</div>
          <h3 style={{ fontSize: 21, lineHeight: 1.2, margin: '6px 0' }}>{it.t}</h3>
          <p style={{ fontSize: 16, color: MUTED }}>{it.d}</p>
          {it.href && it.cta && <Link href={it.href} style={{ display: 'inline-block', marginTop: 12, fontWeight: 600, color: LINK }}>{it.cta}</Link>}
        </div>
      ))}
    </div>
  );
}

function Section({ s }) {
  if (s.type === 'progress') return <Progress s={s} />;
  if (s.type === 'plans') return <Plans s={s} />;
  if (s.type === 'stages') return <Stages s={s} />;
  if (s.type === 'vote') return <CountryVote />;
  if (s.type === 'waitlist') return <Waitlist country={s.country} flag={s.flag} />;
  if (s.type === 'list') return <ul style={{ margin: 0, paddingLeft: 22, lineHeight: 1.9, fontSize: 18, color: MUTED }}>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (s.type === 'text') return <div style={{ display: 'grid', gap: 14, maxWidth: 760, fontSize: 18, color: MUTED }}>{s.paras.map((p) => <p key={p}>{p}</p>)}</div>;
  return <Cards s={s} />;
}

export default function Blocks({ page }) {
  const f = page.form;
  return (
    <>
      <div className="in" style={{ paddingBottom: 16 }}>
        <div className={page.image || page.images ? 'split' : undefined}>
          <div style={page.image || page.images ? { flex: '1 1 380px', minWidth: 0 } : undefined}>
            {page.eyebrow && <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 2, color: LINK }}>{page.eyebrow}</div>}
            <h1 className="h1p" style={{ margin: '10px 0 14px', maxWidth: 860 }}>{page.title}</h1>
            {page.lead && <p style={{ fontSize: 21, color: MUTED, maxWidth: 720 }}>{page.lead}</p>}
            {page.cta && <div style={{ marginTop: 24 }}>{/^https?:/.test(page.cta[1]) ? <a href={page.cta[1]} target="_blank" rel="noopener noreferrer" className="btn">{page.cta[0]}</a> : <Link href={page.cta[1]} className="btn">{page.cta[0]}</Link>}</div>}
          </div>
          {page.images && (
            <div style={{ flex: '1 1 460px', minWidth: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
              {page.images.map((im, k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={k} src={im.src} alt={im.alt} style={{ width: '100%', height: 'auto', aspectRatio: '420 / 488', objectFit: 'cover', borderRadius: 8, display: 'block' }} />
              ))}
            </div>
          )}
          {page.image && (
            <figure style={{ flex: '1 1 340px', minWidth: 0, margin: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.image.src} alt={page.image.alt} style={{ width: '100%', height: 'auto', maxHeight: 520, objectFit: 'cover', borderRadius: 8, display: 'block' }} />
              {page.image.credit && <figcaption style={{ fontSize: 13, color: '#5B6678', marginTop: 8 }}>{page.image.credit}</figcaption>}
            </figure>
          )}
        </div>
      </div>
      {(page.sections || []).map((s, i) => (
        <div key={i} className="in" style={{ paddingTop: 24, paddingBottom: 24 }}>
          {s.h && <h2 className="h2s" style={{ margin: '0 0 16px' }}>{s.h}</h2>}
          {s.p && <p style={{ margin: '0 0 16px', fontSize: 18, color: MUTED, maxWidth: 760 }}>{s.p}</p>}
          <Section s={s} />
        </div>
      ))}
      {f && (
        <section id="contact" style={{ background: '#E3E7E2', marginTop: 40 }}>
          <div className="in" style={{ maxWidth: 848, paddingTop: 64, paddingBottom: 64 }}>
            <h2 className="h2s" style={{ margin: '0 0 10px' }}>{f.h}</h2>
            <p style={{ margin: '0 0 28px', color: MUTED }}>{f.p}</p>
            <ContactForm defaultTopic={f.topic} defaultMessage={f.message} />
          </div>
        </section>
      )}
    </>
  );
}
