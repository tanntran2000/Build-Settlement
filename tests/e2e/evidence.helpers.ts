import { test } from '@playwright/test';
import { isAbsolute, join } from 'node:path';

// Evidence goes to the running test's Playwright output folder (test-results/, git-ignored).
// Set HAVEN_E2E_EVIDENCE_DIR to an absolute folder to collect it there instead, under <folder>/<set>/.
export function evidencePath(set: string, ...parts: string[]): string {
  const root = process.env.HAVEN_E2E_EVIDENCE_DIR;
  if (!root) return test.info().outputPath(...parts);
  if (!isAbsolute(root)) throw new Error('HAVEN_E2E_EVIDENCE_DIR must be an absolute path');
  return join(root, set, ...parts);
}
