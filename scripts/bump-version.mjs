import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const pkgPath = resolve('package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));

// Incrémente le dernier chiffre (ex: 1.0.0 -> 1.0.1)
const parts = pkg.version.split('.').map(Number);
parts[2] = (parts[2] || 0) + 1;
pkg.version = parts.join('.');

// Sauvegarde la nouvelle version dans package.json
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');

// Génère le fichier TypeScript lisible par Angular
const buildDate = new Date().toLocaleString('fr-FR', {
  timeZone: 'Europe/Paris',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

const outPath = resolve('src/environments/version.ts');
mkdirSync(dirname(outPath), { recursive: true });

const content = `// Fichier généré automatiquement lors du build - Ne pas modifier à la main
export const APP_VERSION = {
  version: '${pkg.version}',
  buildDate: '${buildDate}',
} as const;
`;

writeFileSync(outPath, content, 'utf-8');
console.log(`✅ Version incrémentée : v${pkg.version} (${buildDate})`);
