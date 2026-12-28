// Builds the optimized portraits and the social share image.
// Source: photos/portrait-cutout.png, a background-removed portrait (transparent PNG, about 1080 px wide,
// head near the top, shoulders reaching the bottom edge).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'photos/portrait-cutout.png';
const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

await Promise.all(
  [720, 420].map((w) => sharp(SRC).resize({ width: w }).webp({ quality: 84, alphaQuality: 90 }).toFile(`${OUT}/portrait-${w}.webp`)),
);

const portrait = await sharp(SRC).resize({ height: 580 }).png().toBuffer();
const svg = (body) => Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">${body}</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: svg(`<defs><radialGradient id="g" cx="76%" cy="50%" r="45%"><stop offset="0" stop-color="#7a0f24" stop-opacity="0.8"/><stop offset="1" stop-color="#7a0f24" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/>`),
    },
    { input: portrait, gravity: 'southeast' },
    {
      input: svg(`<g font-family="Bebas Neue, Impact, sans-serif"><text x="64" y="300" font-size="132" fill="#f4f1ec">VAISHNAVI</text></g>
        <g font-family="Helvetica, Arial, sans-serif" font-weight="700"><text x="68" y="350" font-size="26" fill="#ff3d5a" letter-spacing="14">THE SERIES</text>
        <text x="68" y="412" font-size="22" fill="#a7a6ad">Full Stack Web Developer</text></g>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('images built');
