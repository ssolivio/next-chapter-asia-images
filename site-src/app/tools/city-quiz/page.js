import Link from 'next/link';
import CityQuiz from '../../components/CityQuiz';
export const metadata = { title: 'Cebu or Dumaguete?', description: 'A five-question quiz to find which Philippine city suits how you like to live.' };
export default function Page() {
  return (
    <section><div className="wrap" style={{ maxWidth: 860 }}>
      <Link href="/tools" style={{ fontWeight: 600, color: '#0F3D73', textDecoration: 'none' }}>{'←'} All free tools</Link>
      <h1 className="sec-title" style={{ marginTop: 14 }}>Cebu or Dumaguete?</h1>
      <p className="sec-sub" style={{ marginBottom: 24 }}>Five quick questions. See your answer right away. No sign-up needed to see it.</p>
      <CityQuiz />
    </div></section>
  );
}
