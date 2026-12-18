import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IS_WIN = process.platform === 'win32';

function runCommand(cmd, args) {
  if (IS_WIN) {
    return execFileSync('cmd.exe', ['/d', '/s', '/c', cmd, ...args], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      timeout: 180_000,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  }
  return execFileSync(cmd, args, {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    timeout: 180_000,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function flattenKeys(node, prefix = '', acc = new Map()) {
  if (typeof node === 'string') {
    acc.set(prefix, node);
    return acc;
  }
  if (node && typeof node === 'object' && !Array.isArray(node)) {
    for (const [key, value] of Object.entries(node)) {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      flattenKeys(value, nextKey, acc);
    }
  }
  return acc;
}

function gateTaaruuDoctor() {
  const output = runCommand('taaruu', ['doctor', '.', '--json']);
  const report = JSON.parse(output);
  if (report.score !== 100 || (report.findings ?? []).length > 0) {
    throw new Error(`Expected 100/100 (0 findings), got ${report.score}/100 (${report.findings?.length ?? 0} findings)`);
  }
  return `Score ${report.score}/100 (Grade ${report.grade}) across ${report.filesScanned} files`;
}

function gateTypegen() {
  runCommand('npx', ['next', 'typegen']);
  return 'Route types generated cleanly';
}

function gateTypecheck() {
  runCommand('npx', ['tsc', '--noEmit']);
  return 'TypeScript strict + noUncheckedIndexedAccess passed';
}

function gateLint() {
  runCommand('npm', ['run', 'lint']);
  return 'ESLint passed with 0 errors';
}

function gateI18nParity() {
  const enJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'messages', 'en.json'), 'utf8'));
  const frJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'messages', 'fr.json'), 'utf8'));
  const enMap = flattenKeys(enJson);
  const frMap = flattenKeys(frJson);

  const missingInFr = [...enMap.keys()].filter((key) => !frMap.has(key));
  const missingInEn = [...frMap.keys()].filter((key) => !enMap.has(key));
  const emptyValues = [
    ...[...enMap.entries()].filter(([, val]) => val.trim().length === 0).map(([k]) => `en:${k}`),
    ...[...frMap.entries()].filter(([, val]) => val.trim().length === 0).map(([k]) => `fr:${k}`),
  ];

  if (missingInFr.length || missingInEn.length || emptyValues.length) {
    throw new Error(
      `i18n parity failure — missingInFr=${missingInFr.join(',')} missingInEn=${missingInEn.join(',')} empty=${emptyValues.join(',')}`,
    );
  }
  return `EN/FR parity verified (${enMap.size} keys, 0 empty values)`;
}

function gateBuild() {
  runCommand('npm', ['run', 'build']);
  return 'Next.js production build succeeded';
}

function gateE2E() {
  const output = runCommand('npm', ['run', 'test:e2e']);
  const match = output.match(/(\d+\s+passed[^|\n]*)/i);
  return match ? `Playwright E2E passed (${match[1].trim()})` : 'Playwright E2E suite passed';
}

function main() {
  const gates = [
    ['1. Taaruu Doctor Audit', gateTaaruuDoctor],
    ['2. Next.js Route Typegen', gateTypegen],
    ['3. Strict TypeScript Check', gateTypecheck],
    ['4. ESLint Verification', gateLint],
    ['5. EN/FR i18n Key Parity', gateI18nParity],
    ['6. Next.js Production Build', gateBuild],
    ['7. Playwright E2E Suite', gateE2E],
  ];

  const startedAt = Date.now();
  let failed = false;

  console.log('=== taaruu-web Self-Hosted / Local CI (7 Gates) ===\n');
  for (const [label, fn] of gates) {
    const gateStart = Date.now();
    try {
      const detail = fn();
      console.log(`[PASS] ${label} (${Date.now() - gateStart}ms)\n       ${detail}`);
    } catch (error) {
      failed = true;
      const msg = error?.stderr?.toString()?.trim() || error?.stdout?.toString()?.trim() || error.message;
      console.error(`[FAIL] ${label} (${Date.now() - gateStart}ms)\n${msg}`);
      break;
    }
  }

  console.log(`\nTotal duration: ${Date.now() - startedAt}ms`);
  if (failed) {
    process.exitCode = 1;
    return;
  }
  console.log('CI Status: ALL 7 GATES PASSED');
}

main();
