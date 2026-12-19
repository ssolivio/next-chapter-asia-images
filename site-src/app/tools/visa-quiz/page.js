import Link from 'next/link';
import VisaQuiz from '../../components/VisaQuiz';
export const metadata = { title: 'Which visa fits you?', description: 'A four-question quiz to find the Philippine retirement visa that fits you.' };
export default function Page() {
  return (
    <section><div className="wrap" style={{ maxWidth: 860 }}>
      <Link href="/tools" style={{ fontWeight: 600, color: '#0F3D73', textDecoration: 'none' }}>{'←'} All free tools</Link>
      <h1 className="sec-title" style={{ marginTop: 14 }}>Which visa fits you?</h1>
      <p className="sec-sub" style={{ marginBottom: 24 }}>Four quick questions. See your answer right away. No sign-up needed to see it.</p>
      <VisaQuiz />
    </div></section>
  );
}
