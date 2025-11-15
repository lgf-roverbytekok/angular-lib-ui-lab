/**
 * scripts/map-tokens.js
 * - Reads figma.tokens.json and mapping.json
 * - Produces tokens.generated.json merging figma tokens and semantic tokens (using references)
 * - Validates that referenced figma keys exist, else exits with error
 */

const fs = require('fs');
const path = require('path');

const FIGMA_PATH = path.join(process.cwd(), 'figma.tokens.json');
const MAPPING_PATH = path.join(process.cwd(), 'mapping.json');
const OUT_PATH = path.join(process.cwd(), 'tokens.generated.json');

function readJSON(p) {
  if (!fs.existsSync(p)) {
    console.error(`Missing file: ${p}`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function setDeep(obj, pathArr, value) {
  let cur = obj;
  for (let i = 0; i < pathArr.length - 1; i++) {
    const k = pathArr[i];
    if (!cur[k]) cur[k] = {};
    cur = cur[k];
  }
  cur[pathArr[pathArr.length - 1]] = value;
}

function getByPath(obj, pathArr) {
  let cur = obj;
  for (let i = 0; i < pathArr.length; i++) {
    if (!cur) return undefined;
    cur = cur[pathArr[i]];
  }
  return cur;
}

function main() {
  const figma = readJSON(FIGMA_PATH);
  const mapping = readJSON(MAPPING_PATH);

  // Start output as deep copy of figma tokens
  const output = JSON.parse(JSON.stringify(figma));

  Object.entries(mapping).forEach(([semanticKey, figmaKey]) => {
    const semanticPath = semanticKey.split('.');
    const figmaPath = figmaKey.split('.');
    const found = getByPath(figma, figmaPath);
    if (!found || typeof found.value === 'undefined') {
      console.error(`Mapping error: Figma token '${figmaKey}' not found for semantic '${semanticKey}'`);
      process.exit(2);
    }
    const ref = `{${figmaKey}.value}`;
    setDeep(output, semanticPath, { value: ref });
  });

  fs.writeFileSync(OUT_PATH, JSON.stringify(output, null, 2), 'utf8');
  console.log(`Wrote ${OUT_PATH}`);
}

main();
