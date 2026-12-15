import fs from 'fs';
import path from 'path';

const TARGET_LAYERS = [
  'src/shared/ui',
  'src/shared/lib',
  'src/shared/hooks',
  'src/shared/api',
  'src/shared/constants',
  'src/shared/providers',
  'src/entities',
  'src/features',
  'src/widgets',
  'src/views',
];

const IGNORE_PATHS = [
  'src/widgets/pdf-preview/ui',
  'src/features/hero-character',
  'src/widgets/hero',
  'src/widgets/showcase',
];

const exportRegex = /^export\s+(const|let|var|function|class|default|type|interface|\{)/m;

function generateIndex(dir) {
  const relativePath = path.relative(process.cwd(), dir).replace(/\\/g, '/');
  if (IGNORE_PATHS.includes(relativePath)) {
    return;
  }

  if (!fs.existsSync(dir)) return;

  const items = fs.readdirSync(dir, { withFileTypes: true });
  const exportLines = [];
  const seenExports = new Set();

  for (const item of items) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      generateIndex(fullPath);

      if (fs.existsSync(path.join(fullPath, 'index.ts')) || fs.existsSync(path.join(fullPath, 'index.tsx'))) {
        const line = `export * from './${item.name}';`;
        if (!seenExports.has(line)) {
          exportLines.push(line);
          seenExports.add(line);
        }
      }
    } else if (
      item.isFile() &&
      /\.(js|jsx|ts|tsx)$/.test(item.name) &&
      !/^index\.(js|jsx|ts|tsx)$/.test(item.name)
    ) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (exportRegex.test(content)) {
        const fileName = item.name.replace(/\.(js|jsx|ts|tsx)$/, '');
        const line = `export * from './${fileName}';`;
        if (!seenExports.has(line)) {
          exportLines.push(line);
          seenExports.add(line);
        }
      }
    }
  }

  const legacyJsIndex = path.join(dir, 'index.js');
  if (fs.existsSync(legacyJsIndex)) {
    fs.unlinkSync(legacyJsIndex);
  }

  if (exportLines.length > 0) {
    const finalContent = exportLines.join('\n') + '\n';
    const indexPath = path.join(dir, 'index.ts');
    if (!fs.existsSync(indexPath) || fs.readFileSync(indexPath, 'utf8') !== finalContent) {
      fs.writeFileSync(indexPath, finalContent);
      console.log(`Generated: ${path.relative(process.cwd(), indexPath)}`);
    }
  }
}

console.log('Generating FSD TypeScript Public API indices...');
TARGET_LAYERS.forEach((layer) => {
  generateIndex(path.resolve(layer));
});
console.log('All index.ts files generated.');
