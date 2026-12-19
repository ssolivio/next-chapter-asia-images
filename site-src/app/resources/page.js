import Link from 'next/link';
export const metadata = { title: 'Resources', description: 'Guides, free tools and checklists for retirees moving to Asia.' };
const ITEMS = [
  ['Guides', 'Plain answers on visas, insurance, money and housing.', '/guides', 'Read the guides'],
  ['Free tools', 'A calculator and quizzes that help you plan.', '/tools', 'See the free tools'],
  ['Checklists', 'Short lists to keep you safe from scams and mistakes.', '/checklists', 'See the checklists'],
];
export default function Resources() {
  return (
    <section><div className="wrap">
      <h1 className="sec-title">Resources</h1>
      <p className="sec-sub" style={{ marginBottom: 28 }}>Everything is free to read. Start with what you need most.</p>
      <div className="grid g3">
        {ITEMS.map(([t, d, h, cta]) => (
          <Link key={t} href={h} className="card" style={{ textDecoration: 'none' }}>
            <h3>{t}</h3>
            <p style={{ color: 'var(--muted)', marginTop: 8 }}>{d}</p>
            <span style={{ display: 'inline-block', marginTop: 12, fontWeight: 600, color: '#0F3D73' }}>{cta} →</span>
          </Link>
        ))}
      </div>
    </div></section>
  );
}
