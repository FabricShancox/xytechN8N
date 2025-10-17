#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const swaggerDir = path.resolve(root, 'api-specs', 'AllSwaggerJson');
const outputDir = path.resolve(root, 'src', 'nodes', 'XytechGeneric', 'operations');

if (!fs.existsSync(swaggerDir)) {
  console.error(`❌ Swagger folder not found at: ${swaggerDir}`);
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(swaggerDir).filter(f => f.endsWith('.json'));
if (files.length === 0) {
  console.error('⚠️ No .json files found in AllSwaggerJson');
  process.exit(0);
}

for (const file of files) {
  const base = path.basename(file, '.json'); // e.g. ArAccount_v2
  const dest = path.join(outputDir, `${base}.ts`);
  if (fs.existsSync(dest)) {
    console.log(`⏭️  Skipped (already exists): ${dest}`);
    continue;
  }

  fs.writeFileSync(
    dest,
    `// Auto-generated operation file for ${base}\n\nexport default {};\n`,
    'utf-8'
  );
  console.log(`✅ Created: ${dest}`);
}

console.log('\n🎉 Done generating operation files.');