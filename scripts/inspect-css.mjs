import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function findCssFiles(dir) {
  const result = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) result.push(...findCssFiles(path));
    if (stat.isFile() && path.endsWith('.css')) result.push(path);
  }
  return result;
}

const cssFiles = findCssFiles('.next/static/css');
for (const file of cssFiles) {
  const css = readFileSync(file, 'utf8');
  console.log(`--- ${file} ---`);
  console.log(css.slice(0, 500));
  console.log('\ncontains invalid joined layer statement:', /@layer\s+reset,\s*tokens,\s*base,\s*components,\s*utilities\s+@layer\s+reset\s*\{/.test(css));
}
