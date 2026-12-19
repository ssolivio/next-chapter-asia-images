"use client";
import { useClerk } from '@clerk/nextjs';

// Clear, labelled buttons instead of the small round picture.
export default function AccountActions({ only }) {
  const { openUserProfile, signOut } = useClerk();
  const edit = (
    <button key="edit" className="btn" onClick={() => openUserProfile()}>Change my name, email or password</button>
  );
  const out = (
    <button key="out" className="btn" style={{ background: 'transparent', color: '#0F1E36', border: '2px solid #0F1E36', padding: '14px 24px' }} onClick={() => signOut({ redirectUrl: '/' })}>Sign out</button>
  );
  const items = only === 'edit' ? [edit] : only === 'signout' ? [out] : [edit, out];
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>{items}</div>;
}
