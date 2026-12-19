import Link from 'next/link';
import AuthNav from './AuthNav';
export default function Header() {
  return (
    <nav className="nav">
      <div className="in">
        <Link href="/" className="logo">Next Chapter Asia</Link>
        <input type="checkbox" id="navt" className="navt" aria-label="Open the menu" />
        <label htmlFor="navt" className="menu-btn">Menu</label>
        <div className="links">
          <Link href="/countries">Countries</Link>
          <Link href="/services">Services</Link>
          <Link href="/membership">Membership</Link>
          <span className="monly"><AuthNav /></span>
          <div className="dd">
            <Link href="/resources" aria-haspopup="true">Resources</Link>
            <div className="sub">
              <Link href="/guides">Guides</Link>
              <Link href="/tools">Free tools</Link>
              <Link href="/checklists">Checklists</Link>
            </div>
          </div>
        </div>
        <div className="navr">
          <span className="donly"><AuthNav /></span>
          <a href="https://calendly.com/hello-nextchapterasia/free-welcome-call" target="_blank" rel="noopener noreferrer" className="gold">Book a free call</a>
        </div>
      </div>
    </nav>
  );
}
