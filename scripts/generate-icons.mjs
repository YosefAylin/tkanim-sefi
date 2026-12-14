import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const iconsDir = join(root, 'public', 'icons');

const card = `
  <rect x="128" y="112" width="256" height="288" rx="36" fill="#ffffff"/>
  <path d="M192 258l48 48 96-112" stroke="#0f766e" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
`;

function buildSvg(content) {
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#0f766e"/>
  ${content}
</svg>`;
}

const iconSvg = buildSvg(card);
const maskableSvg = buildSvg(
  `<g transform="translate(256 256) scale(0.72) translate(-256 -256)">${card}</g>`,
);

await mkdir(iconsDir, { recursive: true });
await writeFile(join(root, 'public', 'icon.svg'), iconSvg, 'utf8');

const targets = [
  { name: 'icon-192.png', size: 192, svg: iconSvg },
  { name: 'icon-512.png', size: 512, svg: iconSvg },
  { name: 'icon-maskable-512.png', size: 512, svg: maskableSvg },
  { name: 'apple-touch-icon.png', size: 180, svg: iconSvg },
];

for (const target of targets) {
  await sharp(Buffer.from(target.svg))
    .resize(target.size, target.size)
    .png()
    .toFile(join(iconsDir, target.name));
  console.log(`generated public/icons/${target.name}`);
}
