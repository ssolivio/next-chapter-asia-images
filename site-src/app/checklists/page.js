import Link from 'next/link';
import ChecklistBoard from '../components/ChecklistBoard';
export const metadata = { title: 'Checklists', description: 'Simple printable checklists to protect you from financial, romance, expat and rental scams when moving to the Philippines.' };
export default function Checklists() {
  return (
    <section><div className="wrap" style={{ maxWidth: 860 }}>
      <h1 className="sec-title">Checklists</h1>
      <p className="sec-sub" style={{ marginBottom: 24 }}>Short lists to keep you safe. Open one, tick the boxes, and get a printable copy by email.</p>
      <ChecklistBoard />
      <p style={{ marginTop: 22, color: 'var(--muted)', fontSize: 15 }}>This is general information, not legal or financial advice. Not sure about something? <Link href="/#contact" style={{ fontWeight: 600, color: '#0F3D73' }}>Ask us</Link> before you pay.</p>
    </div></section>
  );
}
