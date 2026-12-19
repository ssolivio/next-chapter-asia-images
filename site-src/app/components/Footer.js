import Link from 'next/link';
import { COUNTRIES, slugOf } from '../../lib/config';
import Newsletter from './Newsletter';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="in">
        <div className="cols">
          <div style={{ flex: '2 1 300px', minWidth: 0 }}>
            <div className="serif" style={{ fontSize: 26, color: '#EEF0EC', marginBottom: 10 }}>Next Chapter Asia</div>
            <p style={{ marginBottom: 22, maxWidth: 360 }}>Retire in Asia, with help. An American business based in New York City, open now in the Philippines.</p>
            <Newsletter />
          </div>
          <div style={{ flex: '1 1 140px', minWidth: 0 }}>
            <h4>Membership</h4>
            <Link href="/membership">Membership</Link><Link href="/family">Family plan</Link><Link href="/pilot-stays">Pilot stays</Link>
          </div>
          <div style={{ flex: '1 1 140px', minWidth: 0 }}>
            <h4>Resources</h4>
            <Link href="/guides">Guides</Link><Link href="/tools">Free tools</Link><Link href="/checklists">Checklists</Link>
            <Link href="/guides?category=visas">Visa guides</Link><Link href="/guides?category=health">Health and insurance</Link>
            <Link href="/guides?category=money">Money and taxes</Link>
          </div>
          <div style={{ flex: '1 1 140px', minWidth: 0 }}>
            <h4>Countries</h4>
            {COUNTRIES.map((c) => (<Link key={c.name} href={`/countries/${slugOf(c)}`}>{c.flag} {c.name}{c.live ? ' (live)' : ''}</Link>))}
          </div>
          <div style={{ flex: '1 1 140px', minWidth: 0 }}>
            <h4>Company</h4>
            <Link href="/about">About</Link><Link href="/how-we-check">How we check</Link><Link href="/how-we-earn">How we earn</Link>
            <Link href="/partners">Partners</Link><Link href="/#contact">Contact</Link>
          </div>
        </div>
        <div className="legal">
          <span style={{ maxWidth: 700 }}>We label paid links. Partners never change our rankings. We connect you with licensed local clinics and hospitals. We do not provide medical care.</span>
          <span><Link href="/privacy" style={{ display: 'inline' }}>Privacy</Link> · <Link href="/terms" style={{ display: 'inline' }}>Terms</Link> · <Link href="/refunds" style={{ display: 'inline' }}>Refunds</Link> · <Link href="/accessibility" style={{ display: 'inline' }}>Accessibility</Link> · © {new Date().getFullYear()} Next Chapter Asia</span>
        </div>
        <p className="disc">Not legal, immigration, financial, or tax advice. For informational purposes only. Serving North Americans exploring retirement abroad.</p>
      </div>
    </footer>
  );
}
