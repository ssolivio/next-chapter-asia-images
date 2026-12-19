import { SAMPLE_GUIDES as BASE_GUIDES } from './sample-guides';
import { MORE_GUIDES } from './more-guides';

const SAMPLE_GUIDES = [...BASE_GUIDES, ...MORE_GUIDES];

const PROJECT = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

async function sanity(query, params = {}) {
  const qs = new URLSearchParams({ query });
  for (const [k, v] of Object.entries(params)) qs.set('$' + k, JSON.stringify(v));
  const url = `https://${PROJECT}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}?${qs}`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error('Sanity request failed: ' + res.status);
  return (await res.json()).result;
}

// Sanity body is a list of blocks. We turn it into simple {h, p} sections.
function blocksToSections(blocks = []) {
  const out = [];
  for (const b of blocks) {
    const text = (b.children || []).map((c) => c.text).join('');
    if (!text) continue;
    if (b.style === 'h2' || b.style === 'h3') out.push({ h: text, p: '' });
    else if (out.length && out[out.length - 1].p === '') out[out.length - 1].p = text;
    else out.push({ h: '', p: text });
  }
  return out;
}

export async function getGuides() {
  if (!PROJECT) return SAMPLE_GUIDES;
  try {
    const rows = await sanity('*[_type=="guide"]|order(_createdAt desc){title,"slug":slug.current,category,summary}');
    return rows.map((r) => ({ ...r, body: [] }));
  } catch (e) {
    console.error(e);
    return SAMPLE_GUIDES;
  }
}

export async function getGuide(slug) {
  if (!PROJECT) return SAMPLE_GUIDES.find((g) => g.slug === slug) || null;
  try {
    const r = await sanity('*[_type=="guide" && slug.current==$slug][0]{title,"slug":slug.current,category,summary,body}', { slug });
    return r ? { ...r, body: blocksToSections(r.body) } : null;
  } catch (e) {
    console.error(e);
    return SAMPLE_GUIDES.find((g) => g.slug === slug) || null;
  }
}

// Guides that have a photo in /public/guides (fetched at build time).
export const GUIDE_PHOTOS = ['retirement-visa-philippines', 'medicare-abroad', 'cebu-or-dumaguete-costs', 'moving-money-abroad', 'renting-first-philippines', 'us-taxes-living-abroad', 'cebu-or-dumaguete-which-city', 'health-insurance-abroad', 'sri-lanka-retirement-visa'];
