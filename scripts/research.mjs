import { mkdir, writeFile } from 'node:fs/promises';
const names = ['react','react-hook-form','zod','@tanstack/react-query','axios','@fullcalendar/core','date-fns','chart.js','lucide','zustand','next','@angular/core','vue'];
const rows = await Promise.all(names.map(async name => {
  const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  const data = await response.json(), version = data['dist-tags'].latest, current = data.versions[version];
  return { name, version, license: current.license, released: data.time[version], unpackedBytes: current.dist?.unpackedSize ?? null, repository: current.repository, homepage: current.homepage, source: `https://registry.npmjs.org/${encodeURIComponent(name)}`, consultedAt: new Date().toISOString() };
}));
await mkdir('docs/atividade-1', { recursive: true });
await writeFile('docs/atividade-1/registro-pacotes.json', JSON.stringify(rows, null, 2) + '\n');
console.log(rows.map(r => `${r.name}: ${r.version} | ${r.license} | ${r.unpackedBytes} bytes`).join('\n'));
