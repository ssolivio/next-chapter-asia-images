import { verify } from '../../../lib/tokens';
import { unsubscribeEmail } from '../../../lib/db';

const page = (msg) => new Response(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unsubscribe</title><body style="font-family:Arial,sans-serif;max-width:480px;margin:60px auto;padding:0 20px;color:#0F1E36"><h2 style="font-family:Georgia,serif;font-weight:500">${msg}</h2><p><a href="/" style="color:#0F3D73">Back to Next Chapter Asia</a></p></body>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });

export async function GET(req) {
  const u = new URL(req.url);
  const email = (u.searchParams.get('e') || '').trim().toLowerCase();
  if (!email || !verify(email, 'unsub', u.searchParams.get('t'))) return page('This link is not valid. Please write to hello@nextchapterasia.com and we will remove you.');
  await unsubscribeEmail(email);
  return page('You are unsubscribed. You will not get our emails.');
}
