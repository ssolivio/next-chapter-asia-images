import Link from 'next/link';
export const metadata = { title: 'Free tools', description: 'Free tools to plan a retirement in the Philippines: an affordability calculator, a visa quiz, a city quiz and a moving checklist builder.' };
const TOOLS = [
  ['Can you afford to live in the Philippines?', 'Tell us your income and how you want to live. See in a minute if it could work, and where.', '/#calculator', 'Use the calculator'],
  ['Which visa fits you?', 'Four quick questions to find the retirement visa that suits you, and what it costs.', '/tools/visa-quiz', 'Take the visa quiz'],
  ['Cebu or Dumaguete?', 'Answer five questions about how you like to live and see which city suits you.', '/tools/city-quiz', 'Take the city quiz'],
  ['Moving checklist builder', 'Pick your move date and get a to-do list with dates. We can email it as a PDF you can print.', '/tools/moving-checklist', 'Build my checklist'],
];
export default function Tools() {
  return (
    <section><div className="wrap">
      <h1 className="sec-title">Free tools</h1>
      <p className="sec-sub" style={{ marginBottom: 28 }}>Simple tools to help you plan. No sign-up needed to use them.</p>
      <div className="grid g2">
        {TOOLS.map(([t, d, h, cta]) => (
          <Link key={t} href={h} className="card" style={{ textDecoration: 'none' }}>
            <h3>{t}</h3>
            <p style={{ color: 'var(--muted)', marginTop: 8 }}>{d}</p>
            <span style={{ display: 'inline-block', marginTop: 12, fontWeight: 600, color: '#0F3D73' }}>{cta} {'→'}</span>
          </Link>
        ))}
      </div>
    </div></section>
  );
}
