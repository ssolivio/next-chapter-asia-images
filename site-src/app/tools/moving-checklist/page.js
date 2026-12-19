import Link from 'next/link';
import MoveChecklist from '../../components/MoveChecklist';
export const metadata = { title: 'Moving checklist builder', description: 'Pick your move date and get a dated to-do list for moving to the Philippines.' };
export default function Page() {
  return (
    <section><div className="wrap" style={{ maxWidth: 860 }}>
      <Link href="/tools" style={{ fontWeight: 600, color: '#0F3D73', textDecoration: 'none' }}>{'←'} All free tools</Link>
      <h1 className="sec-title" style={{ marginTop: 14 }}>Moving checklist builder</h1>
      <p className="sec-sub" style={{ marginBottom: 24 }}>Pick your move date and we will build your list, with a date for each step.</p>
      <MoveChecklist />
    </div></section>
  );
}
