/**
 * Fetches OMDB poster URLs for all movies in the app and writes omdbPosters.js.
 * Run: node scripts/fetch-omdb-posters.mjs
 * Requires .env with VITE_OMDB_API_KEY.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

// Load .env
try {
  const envPath = path.join(root, '.env');
  const env = fs.readFileSync(envPath, 'utf8');
  env.split('\n').forEach((line) => {
    const eq = line.indexOf('=');
    if (eq > 0) {
      const key = line.slice(0, eq).trim();
      const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      process.env[key] = val;
    }
  });
} catch (_) {}

const API_KEY = process.env.VITE_OMDB_API_KEY;
if (!API_KEY) {
  console.error('Missing VITE_OMDB_API_KEY in .env');
  process.exit(1);
}

const BASE = 'https://www.omdbapi.com/';

// All items that need poster: id, title, year, type (movie|series)
const ITEMS = [
  { id: 'featured-1', title: 'How to Train Your Dragon', year: 2010, type: 'movie' },
  { id: 'm1', title: 'Dune: Part Two', year: 2024, type: 'movie' },
  { id: 'm2', title: 'Oppenheimer', year: 2023, type: 'movie' },
  { id: 'm3', title: 'The Batman', year: 2022, type: 'movie' },
  { id: 'm4', title: 'Top Gun: Maverick', year: 2022, type: 'movie' },
  { id: 'm5', title: 'Spider-Man: No Way Home', year: 2021, type: 'movie' },
  { id: 'm6', title: 'Interstellar', year: 2014, type: 'movie' },
  { id: 'm7', title: 'Killers of the Flower Moon', year: 2023, type: 'movie' },
  { id: 'm8', title: 'Poor Things', year: 2023, type: 'movie' },
  { id: 'a1', title: 'Indiana Jones and the Dial of Destiny', year: 2023, type: 'movie' },
  { id: 'a2', title: 'Jumanji: The Next Level', year: 2019, type: 'movie' },
  { id: 'a3', title: 'The Lost City', year: 2022, type: 'movie' },
  { id: 'a4', title: 'Uncharted', year: 2022, type: 'movie' },
  { id: 'a5', title: 'Jungle Cruise', year: 2021, type: 'movie' },
  { id: 'a6', title: 'Free Guy', year: 2021, type: 'movie' },
  { id: 'ac1', title: 'John Wick: Chapter 4', year: 2023, type: 'movie' },
  { id: 'ac2', title: 'Mission: Impossible Dead Reckoning', year: 2023, type: 'movie' },
  { id: 'ac3', title: 'Fast X', year: 2023, type: 'movie' },
  { id: 'ac4', title: 'The Equalizer 3', year: 2023, type: 'movie' },
  { id: 'ac5', title: 'Bullet Train', year: 2022, type: 'movie' },
  { id: 'ac6', title: 'The Gray Man', year: 2022, type: 'movie' },
  { id: 'c1', title: 'The Super Mario Bros. Movie', year: 2023, type: 'movie' },
  { id: 'c2', title: 'Barbie', year: 2023, type: 'movie' },
  { id: 'c3', title: 'No Hard Feelings', year: 2023, type: 'movie' },
  { id: 'c4', title: 'Cocaine Bear', year: 2023, type: 'movie' },
  { id: 'c5', title: 'The Holdovers', year: 2023, type: 'movie' },
  { id: 'c6', title: 'Dungeons and Dragons Honor Among Thieves', year: 2023, type: 'movie' },
  { id: 'cr1', title: 'The Irishman', year: 2019, type: 'movie' },
  { id: 'cr2', title: 'Knives Out', year: 2019, type: 'movie' },
  { id: 'cr3', title: 'The Gentlemen', year: 2019, type: 'movie' },
  { id: 'cr4', title: 'Glass Onion', year: 2022, type: 'movie' },
  { id: 'cr5', title: 'The Killer', year: 2023, type: 'movie' },
  { id: 'd1', title: 'The Whale', year: 2022, type: 'movie' },
  { id: 'd2', title: 'Aftersun', year: 2022, type: 'movie' },
  { id: 'd3', title: 'Everything Everywhere All at Once', year: 2022, type: 'movie' },
  { id: 'd4', title: 'The Fabelmans', year: 2022, type: 'movie' },
  { id: 'd5', title: 'CODA', year: 2021, type: 'movie' },
  { id: 'd6', title: 'Nomadland', year: 2020, type: 'movie' },
  { id: 'd7', title: 'The Father', year: 2020, type: 'movie' },
  { id: 'd8', title: 'Past Lives', year: 2023, type: 'movie' },
  { id: 'd9', title: '12 Years a Slave', year: 2013, type: 'movie' },
  { id: 'd10', title: 'The Banshees of Inisherin', year: 2022, type: 'movie' },
  { id: 'f1', title: 'The Lord of the Rings: The Rings of Power', year: 2022, type: 'series' },
  { id: 'f2', title: 'House of the Dragon', year: 2022, type: 'series' },
  { id: 'f3', title: 'The Sandman', year: 2022, type: 'series' },
  { id: 'f4', title: 'Avatar: The Way of Water', year: 2022, type: 'movie' },
  { id: 'f5', title: 'Wonka', year: 2023, type: 'movie' },
  { id: 'h1', title: 'Talk to Me', year: 2023, type: 'movie' },
  { id: 'h2', title: 'Smile', year: 2022, type: 'movie' },
  { id: 'h3', title: 'Nope', year: 2022, type: 'movie' },
  { id: 'h4', title: 'M3GAN', year: 2023, type: 'movie' },
  { id: 'h5', title: 'The Black Phone', year: 2022, type: 'movie' },
];

async function fetchPoster(item) {
  const params = new URLSearchParams({
    s: item.title,
    y: String(item.year),
    apikey: API_KEY,
  });
  if (item.type) params.set('type', item.type);
  const url = `${BASE}?${params.toString()}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.Response === 'True' && data.Search?.length > 0) {
    const poster = data.Search[0].Poster;
    if (poster && poster !== 'N/A') return poster;
  }
  return null;
}

async function main() {
  const posters = {};
  for (const item of ITEMS) {
    const poster = await fetchPoster(item);
    if (poster) {
      posters[item.id] = poster;
      console.log(`✓ ${item.id} ${item.title}`);
    } else {
      console.warn(`✗ ${item.id} ${item.title} (no poster)`);
    }
    await new Promise((r) => setTimeout(r, 200)); // rate limit
  }

  const outPath = path.join(root, 'src', 'data', 'omdbPosters.js');
  const content = `// Auto-generated by scripts/fetch-omdb-posters.mjs – OMDB poster URLs
// Run: node scripts/fetch-omdb-posters.mjs

export const omdbPosters = ${JSON.stringify(posters, null, 2)};
`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`\nWrote ${outPath} (${Object.keys(posters).length} posters)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
