import Link from 'next/link';
import { COUNTRIES, slugOf, CALL_URL } from '../lib/config';
import { PARTNER_LIST } from '../lib/content';
import { getGuides, GUIDE_PHOTOS } from '../lib/guides';
import CountryVote from './components/CountryVote';
import ContactForm from './components/ContactForm';
import AffordCalculator from './components/AffordCalculator';
import PhMap from './components/PhMap';

export const revalidate = 300;

const MUTED = '#4B586B';
const LINK = '#0F3D73';
const SERVICES = ['Visa', 'Airport pickup', 'Insurance', 'Bank and money transfers', 'Budget advice', 'Check who you\u2019re dealing with', 'A place to live', 'An emergency plan', 'Licensed medical care', 'Shipping from the US'];
const FACTS = [
  ['Based in New York City', 'A U.S. company, so your agreement, your payments and your questions stay close to home.'],
  ['Active across the Philippines', 'Our team and licensed partners work in every city retirees favor, from Baguio to Davao.'],
  ['We understand where you come from', 'You work with North Americans who know your lifestyle expectations, your worries and what home is like.'],
];
const WHY = [
  ['English is widely spoken', 'English is an official language, so daily life, shopping and paperwork work in English.'],
  ['Cities, beaches and mountains', 'Busy cities, quiet beach towns, mountain retreats, and more than 7,000 islands.'],
  ['Affordable living', 'Rent, food and help at home typically cost less than in most U.S. and Canadian cities.'],
  ['Warm weather all year', 'A tropical climate, so you can leave the winter coat behind.'],
  ['A retirement visa for foreigners', 'The Philippines runs a special retiree visa for people who want to live there long term.'],
  ['Warm, welcoming people', 'Neighbors who are used to visitors and happy to help a newcomer find their feet.'],
];
const HOW = [
  ['Talk to us', 'Book a free 20-minute call. Tell us your budget, your health needs and your dates.'],
  ['Plan the move', 'We help with your visa, insurance, money transfers and shipping, and check who you are dealing with.'],
  ['Land and settle', 'We meet you at the airport, and you stay in a furnished home while you decide.'],
  ['Live with help nearby', 'A local helper visits and runs errands, and we connect you with licensed clinics. Your emergency plan is ready.'],
];
const TIERS = [['30', 'days', 'Try it. See if daily life suits you.'], ['90', 'days', 'Settle in. Sort out your visa and insurance while you live there.'], ['1', 'year', 'Move for good, with help the whole way.']];
const STEPS = [
  ['Check', 'We confirm their license and who they are.'],
  ['Ask', 'Real members tell us how it went. Prices are shown up front.'],
  ['Watch', 'Too many complaints and we remove them. Money never buys a better spot.'],
];
const FAQ = [
  ['Who is Next Chapter Asia?', 'An American business based in New York City, with strong ties to the Philippines. We help North American retirees plan and make the move, with licensed local partners and helpers.', null],
  ['What happens on the free call?', 'It takes 20 minutes. We learn what you want, answer your questions, and tell you honestly whether and how we can help. There is no obligation.', null],
  ['Do you provide medical care?', 'No. We connect you with licensed local clinics and hospitals. We do not provide medical care.', null],
  ['Is this legal, tax or financial advice?', 'No. Our guides and calls are for information only. Talk to a licensed professional about your own situation.', null],
  ['Does Medicare pay for care there?', 'Almost never. Most people buy other insurance.', '/guides/medicare-abroad'],
  ['What is the SRRV?', 'A retiree visa for the Philippines. You can stay without leaving to renew.', '/guides/retirement-visa-philippines'],
  ['Should I rent first?', 'Yes. Rent for 90 days before you buy anything.', '/guides/renting-first-philippines'],
];
const PRICES = [
  ['A simple meal out', '\u20B1150', 'Cheap restaurant'],
  ['Rent, outside the centre', '\u20B114,000', 'One bedroom, a month'],
  ['Rent, city centre', '\u20B128,125', 'One bedroom, a month'],
  ['Internet', '\u20B12,437', 'Fast and unlimited, a month'],
  ['Power, water, trash', '\u20B14,861', 'A month, 85 m2 home'],
  ['Coffee', '\u20B1158', 'One cappuccino'],
  ['Eggs', '\u20B197', 'A dozen'],
  ['Bus pass', '\u20B1437', 'A month'],
];
const CHIPS = [['Pilot stays', '/pilot-stays'], ['Visa help', '/services#visa'], ['Insurance', '/services#insurance'], ['Homes to rent', '/guides?category=housing'], ['Medical care help', '/services#medical'], ['Money and taxes', '/services#money']];

export default async function Home() {
  const guides = await getGuides();
  const soon = COUNTRIES.filter((c) => !c.live);
  return (
    <div>
      <div className="cw">
        <div className="mast">
          <div className="m">Next Chapter Asia</div>
          <div className="tag"><span>Retiring in the Philippines, with help</span><span>An American business with strong ties to the Philippines</span><span>Open now in the Philippines</span></div>
        </div>
        <div className="cover">
          <div className="sv">
            <div className="k">We help with</div>
            <ul>{SERVICES.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <figure className="fig" style={{ margin: 0 }}>
            <img src="/guides/hero-street.webp" alt="An older man and a local woman walking and talking on a city street in the Philippines" width="1200" height="675" />
            <figcaption>Walking with a local helper on your first week.</figcaption>
          </figure>
          <div className="rt">
            <h1>Retire in Asia with people who help every step.</h1>
            <p className="sub">Open now in the Philippines. Talk to a real person first, free.</p>
            <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className="btn">Book a free 20-minute call</a>
            <div className="alt"><Link href="/membership">Membership</Link><Link href="/moving">Relocation Package</Link></div>
            <p style={{ marginTop: 18, color: MUTED }}>Already moved? <Link href="/join" style={{ fontWeight: 600, color: LINK }}>Join us</Link></p>
          </div>
        </div>
      </div>

      <section className="pullsec"><div className="cw">
        <p className="t">An American business with deep ties to the Philippines.</p>
        <p className="lead">Next Chapter Asia is based in New York City and works with licensed partners and helpers across the Philippines. You deal with people who speak your language and answer to you.</p>
        <div className="facts3">{FACTS.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
      </div></section>

      <section className="sect"><div className="cw">
        <h2 className="big" style={{ maxWidth: '14em' }}>Why so many Americans and Canadians choose the Philippines</h2>
        <div className="why3">{WHY.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
      </div></section>

      <section className="sect navy" id="cities"><div className="cw"><PhMap /></div></section>

      <section className="sect" id="how"><div className="cw">
        <h2 className="big">How it works</h2>
        <div className="steps4">{HOW.map(([a, b], i) => <div key={a}><div className="n">{i + 1}</div><h3>{a}</h3><p>{b}</p></div>)}</div>
        <p style={{ marginTop: 32 }}><Link href="/first-year" style={{ fontWeight: 600, color: LINK }}>See what your first year looks like</Link></p>
      </div></section>

      <section className="photoband" style={{ backgroundImage: 'linear-gradient(rgba(7,16,32,.6),rgba(7,16,32,.6)), url(/guides/renting-first-philippines.webp)' }}>
        <div className="cw">
          <blockquote className="t" style={{ margin: 0 }}>Rent first. Buy nothing for 90 days.</blockquote>
          <p style={{ margin: '18px 0 0', fontSize: 19 }}>Our one piece of advice for anyone moving abroad.</p>
        </div>
      </section>

      <section id="pilot" className="sect"><div className="cw">
        <h2 className="big">Live there first. Then decide.</h2>
        <p style={{ marginTop: 14, fontSize: 18, color: MUTED, maxWidth: '36em' }}>We give you a furnished home and a local guide, connect you with licensed local clinics and hospitals, and help with the visa and insurance. You keep your house until you decide.</p>
        <div id="stays" className="stays3">{TIERS.map(([n, u, d]) => (
          <div key={n}><div className="n">{n}</div><div className="u">{u}</div><p>{d}</p><p style={{ marginTop: 12 }}><Link href="/pilot-stays#contact">Ask about this</Link></p></div>
        ))}</div>
      </div></section>

      <section id="guides" className="sect alt" style={{ paddingBottom: 64 }}>
        <div className="cw" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 className="big">Guides before you go</h2>
          <Link href="/guides" style={{ fontWeight: 600, color: LINK }}>All guides</Link>
        </div>
        <div className="gcar">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`}>
              {GUIDE_PHOTOS.includes(g.slug) ? <img src={`/guides/${g.slug}.webp`} alt="" width="1200" height="675" loading="lazy" /> : <div className="ph" />}
              <span>{g.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="calculator" className="cw" style={{ paddingTop: 72, paddingBottom: 24 }}>
        <AffordCalculator />
      </section>

      <section id="prices" className="cw" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <h2 className="big" style={{ fontSize: 'clamp(30px,3.6vw,44px)', marginBottom: 22 }}>What everyday things cost in Cebu City</h2>
        <div className="grid g4" style={{ gap: 0, borderTop: '1px solid #0F1E36' }}>
          {PRICES.map(([a, b, c]) => (
            <div key={a} style={{ padding: '18px 16px 18px 0', borderBottom: '1px solid #C7CDD0' }}>
              <div className="serif" style={{ fontSize: 30, lineHeight: 1.1 }}>{b}</div>
              <div style={{ fontWeight: 600, marginTop: 4 }}>{a}</div>
              <div style={{ fontSize: 15, color: MUTED }}>{c}</div>
            </div>
          ))}
        </div>
        <p style={{ margin: '14px 0 0', fontSize: 15, color: MUTED }}>Prices are in Philippine pesos (&#8369;). Source: <a href="https://www.numbeo.com/cost-of-living/in/Cebu" target="_blank" rel="noopener noreferrer" style={{ color: LINK, fontWeight: 600 }}>Numbeo</a>, reported by residents, last updated March 2023. Treat them as a rough guide. We will check them with local members.</p>
      </section>

      <section id="countries" className="sect alt"><div className="cw">
        <h2 className="big" style={{ fontSize: 'clamp(30px,3.6vw,44px)' }}>Seven countries, seven very different retirements</h2>
        <p style={{ fontSize: 19, color: MUTED, margin: '10px 0 28px' }}><b style={{ color: '#0F1E36' }}>Today we help in the Philippines.</b> The other six are coming soon.</p>
        <div style={{ background: '#fff', borderRadius: 6, padding: 32, border: '2px solid #0F1E36', display: 'flex', flexWrap: 'wrap', gap: '20px 40px', alignItems: 'center', marginBottom: 18 }}>
          <div style={{ flex: '1 1 360px', minWidth: 0 }}>
            <div style={{ display: 'inline-block', background: '#0F1E36', color: '#fff', fontSize: 13, fontWeight: 600, letterSpacing: 1.5, padding: '6px 14px', borderRadius: 4 }}>LIVE</div>
            <h3 style={{ fontSize: 34, margin: '12px 0 4px' }}><Link href="/countries/philippines" style={{ textDecoration: 'none' }}>🇵🇭 Philippines</Link></h3>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#5B6678' }}>SRRV RETIREE VISA</div>
            <p style={{ margin: '10px 0 0' }}>You can stay without leaving to renew. Many people speak English. We help in the most popular retiree cities.</p>
          </div>
          <div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 15, fontWeight: 600 }}>
            {CHIPS.map(([c, h]) => (<Link key={c} href={h} style={{ background: '#EEF0EC', borderRadius: 4, padding: '9px 16px', textDecoration: 'none' }}>{c}</Link>))}
          </div>
        </div>
        <div className="grid g3" style={{ gap: 14, marginBottom: 18 }}>
          {soon.map((c) => (
            <Link key={c.name} href={`/countries/${slugOf(c)}`} style={{ background: '#fff', border: '1px solid #D5DADC', borderRadius: 6, padding: 22, textDecoration: 'none' }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, color: '#5B6678' }}>COMING SOON</div>
              <h3 style={{ fontSize: 24, margin: '8px 0 4px', lineHeight: 1.2 }}>{c.flag} {c.name}</h3>
            </Link>
          ))}
        </div>
        <CountryVote />
      </div></section>

      <section id="family" className="cw" style={{ display: 'flex', flexWrap: 'wrap', gap: 20, padding: '72px 40px' }}>
        <div style={{ flex: '1 1 400px', minWidth: 0, background: '#0F1E36', color: '#EEF0EC', borderRadius: 6, padding: 36 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#E5B454' }}>Family plan</div>
          <h2 style={{ fontSize: 34, lineHeight: 1.1, margin: '8px 0 10px' }}>Is your parent moving?</h2>
          <p style={{ margin: '0 0 16px', color: '#C5CFDC', fontSize: 17 }}>Weekly check-ins, an emergency file, and a local contact you can call. $49.99 a month. Visits and errands by request.</p>
          <Link href="/family" style={{ fontWeight: 600, color: '#E5B454', textDecoration: 'none' }}>See the family plan</Link>
        </div>
        <div style={{ flex: '1 1 400px', minWidth: 0, background: '#fff', border: '1px solid #D5DADC', borderRadius: 6, padding: 36 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: LINK }}>Membership</div>
          <h2 style={{ fontSize: 34, lineHeight: 1.1, margin: '8px 0 10px' }}>Get help after you move.</h2>
          <p style={{ margin: '0 0 16px', color: MUTED, fontSize: 17 }}>Rule alerts, a document safe, a monthly group call and partner discounts. $24.99 a month, or $249 a year.</p>
          <Link href="/membership" style={{ fontWeight: 600, color: LINK, textDecoration: 'none' }}>See membership</Link>
        </div>
      </section>

      <section id="how-we-check" className="sect alt"><div className="cw" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: '48px 72px', alignItems: 'start' }}>
        <div>
          <h2 className="big"><Link href="/how-we-check" style={{ textDecoration: 'none' }}>We check everyone before we list them.</Link></h2>
          <div className="three2" style={{ gridTemplateColumns: '1fr', gap: 20 }}>{STEPS.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
          <div style={{ marginTop: 36, borderTop: '1px solid #0F1E36', paddingTop: 20 }}>
            <h3 style={{ fontSize: 30 }}>Live in the Philippines? Guide newcomers.</h3>
            <p style={{ margin: '8px 0 16px', color: MUTED }}>We pay local hosts to meet new people and help in the first week.</p>
            <Link href="/partners/neighbor" className="btn" style={{ padding: '13px 24px', fontSize: 16 }}>Apply to host</Link>
          </div>
        </div>
        <div className="faq">
          <h2 style={{ fontSize: 40, marginBottom: 18 }}>Questions</h2>
          {FAQ.map(([q, a, h]) => (
            <details key={q}><summary>{q}</summary><p>{a}{h && <> <Link href={h}>Read the guide</Link></>}</p></details>
          ))}
        </div>
      </div></section>

      <section id="partners" className="cw" style={{ padding: '72px 40px' }}>
        <h2 className="big" style={{ fontSize: 'clamp(30px,3.6vw,44px)', margin: '0 0 24px' }}>Partner with us</h2>
        <div className="grid g3" style={{ gap: 16 }}>
          {PARTNER_LIST.map(([slug, n, t, cta]) => (
            <Link key={slug} href={`/partners/${slug}`} style={{ border: '1px solid #0F1E36', borderRadius: 6, padding: 24, textDecoration: 'none' }}>
              <h3 style={{ fontSize: 26, margin: '0 0 6px' }}>{n}</h3>
              <p style={{ margin: '0 0 12px', fontSize: 16, color: MUTED }}>{t}</p>
              <span style={{ fontWeight: 600, color: LINK, fontSize: 16 }}>{cta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact" className="sect alt">
        <div className="cw" style={{ maxWidth: 848 }}>
          <h2 className="big" style={{ fontSize: 'clamp(30px,3.6vw,44px)', margin: '0 0 10px' }}>Contact us</h2>
          <p style={{ margin: '0 0 28px', fontSize: 17, color: MUTED }}>Questions about moving? Send us a note. We reply within one business day.</p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
