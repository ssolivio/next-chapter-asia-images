import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '@clerk/nextjs/server';
import AccountActions from '../components/AccountActions';
import ManageBilling from '../components/ManageBilling';
import { AUTH_ON } from '../../lib/auth';
import { getStripe, findCustomer, planFromPrice, PLAN_NAMES } from '../../lib/stripe';

export const metadata = { title: 'My account', robots: { index: false } };
export const dynamic = 'force-dynamic';

const MUTED = '#4B586B';
const fmt = (unix) => new Date(unix * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

async function plans(email) {
  const stripe = getStripe();
  if (!stripe || !email) return [];
  try {
    const customer = await findCustomer(stripe, email);
    if (!customer) return [];
    const subs = await stripe.subscriptions.list({ customer: customer.id, status: 'all', limit: 10 });
    return subs.data
      .filter((s) => ['active', 'trialing', 'past_due'].includes(s.status))
      .map((s) => ({
        name: PLAN_NAMES[planFromPrice(s.items.data[0]?.price?.id)] || 'Your plan',
        status: s.status,
        until: s.current_period_end,
        ending: s.cancel_at_period_end,
      }));
  } catch { return []; }
}

export default async function Account() {
  if (!AUTH_ON) redirect('/sign-in');
  const user = await currentUser();
  if (!user) redirect('/sign-in');
  const email = user.primaryEmailAddress?.emailAddress;
  const mine = await plans(email);
  return (
    <section><div className="wrap" style={{ maxWidth: 860 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <h1 className="sec-title" style={{ margin: 0 }}>{user.firstName ? `Hello, ${user.firstName}` : 'My account'}</h1>
        <AccountActions only="signout" />
      </div>

      <div className="grid g2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ display: 'grid', gap: 12 }}>
          <h2 className="serif" style={{ fontSize: 24 }}>My plan</h2>
          {mine.length === 0 && (<>
            <p style={{ color: MUTED }}>You do not have a plan yet. If you just paid, it can take a minute to show up, and it must use the same email as this account ({email}).</p>
            <div><Link href="/membership" className="btn btn-red">See plans</Link></div>
          </>)}
          {mine.map((p) => (
            <div key={p.name + p.until}>
              <div style={{ fontWeight: 600 }}>{p.name}</div>
              <div style={{ color: MUTED }}>
                {p.status === 'past_due' ? 'Your last payment did not go through. Please update your card.' : p.ending ? `Ends on ${fmt(p.until)}` : `Renews on ${fmt(p.until)}`}
              </div>
            </div>
          ))}
          {mine.length > 0 && <ManageBilling />}
        </div>

        <div className="card" style={{ display: 'grid', gap: 12 }}>
          <h2 className="serif" style={{ fontSize: 24 }}>My details</h2>
          <div style={{ color: MUTED }}>{[user.firstName, user.lastName].filter(Boolean).join(' ') || 'No name yet'}<br />{email}</div>
          <AccountActions only="edit" />
        </div>
      </div>

      <div className="card" style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="serif" style={{ fontSize: 24 }}>Need help with your move?</h2>
          <p style={{ color: MUTED }}>Write to us. We reply within one business day.</p>
        </div>
        <Link href="/#contact" className="btn btn-red">Contact us</Link>
      </div>
    </div></section>
  );
}
