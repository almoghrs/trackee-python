import { readFileSync } from 'node:fs';
import { normalizeSpec } from './scripts/normalize-spec.mjs';

/** @type {import('@hey-api/openapi-python').UserConfig} */
export default {
  input: normalizeSpec(JSON.parse(readFileSync(new URL('./openapi.json', import.meta.url), 'utf8'))),
  output: { path: './src/trackee/_generated' },
  plugins: ['pydantic'],
};
