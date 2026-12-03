#!/usr/bin/env node
// shell-portability-check.mjs
// Do the shipped shell hooks use anything a stock Mac does not have?
//
// WHY IT EXISTS. Through v3.26.1 two warn-only hooks did nothing on a stock Mac.
// post-bash-encoding-check.sh counted with grep -P, which BSD grep refuses; the
// error went to /dev/null and every count read 0. post-bash-move-audit.sh used
// declare -A, which bash 3.2 refuses, and timeout, which macOS does not ship.
// Both exited 0, so each read clean while it checked nothing. CI ran only on
// Linux, where all three exist, so the suite was green the whole time. A
// recipient reported it from a real Mac in issue #1 with a tested fix (v3.26.2).
//
// WHAT IT CHECKS. Every non-comment line of every hook for a construct that is
// GNU only or needs bash 4, each named with the reason. A line that uses one on
// purpose, behind a check that the tool exists, carries "# portable: <why>" and
// passes. The macOS job in verify.yml is the real proof; this is the check that
// runs on any machine, before a Mac ever sees the file.
//
// Usage:
//   node "Council Chamber/scripts/hooks/shell-portability-check.mjs"            scan the hooks
//   node "Council Chamber/scripts/hooks/shell-portability-check.mjs" <file...>  scan these files
//   node "Council Chamber/scripts/hooks/shell-portability-check.mjs" --selftest plants, then a clean control
// Exit codes: 0 clean (or every plant caught), 1 a finding (or a plant missed), 2 usage.

import { readFileSync, readdirSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

export const RULES = [
  { re: /\bgrep\s+(?:-[A-Za-z]*P[A-Za-z]*\b|--perl-regexp\b)/, why: 'grep -P is GNU only; BSD grep on macOS refuses it' },
  { re: /\b(?:declare|local|typeset)\s+-[a-zA-Z]*A/, why: 'associative arrays need bash 4; macOS ships bash 3.2' },
  { re: /\b(?:mapfile|readarray)\b/, why: 'mapfile and readarray need bash 4' },
  { re: /\$\{[A-Za-z_][A-Za-z0-9_]*(?:,,|\^\^)\}/, why: 'case conversion in ${var,,} needs bash 4' },
  { re: /\[\[\s+-v\s/, why: '[[ -v ]] needs bash 4.2' },
  { re: /\|&|&>>/, why: '|& and &>> need bash 4' },
  { re: /(?:^|[\s;&|(<])timeout\s+\d/, why: 'timeout is GNU coreutils and absent on a stock Mac' },
  { re: /\bsed\s+(?:-[a-zA-Z]+\s+)*-i(?:\s|$)/, why: 'sed -i with no suffix argument is GNU only; BSD sed takes the next word as the suffix' },
  { re: /\bdate\s+(?:-[a-zA-Z]+\s+)*-d\b/, why: 'date -d is GNU only; BSD date reads -d differently' },
  { re: /\bstat\s+(?:-[a-zA-Z]+\s+)*-c\b/, why: 'stat -c is GNU only; BSD stat uses -f' },
  { re: /\s-printf\b/, why: 'find -printf is GNU only' },
];

export function scan(text) {
  const hits = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (/^\s*#/.test(line)) return;
    if (/#\s*portable:/.test(line)) return;
    for (const { re, why } of RULES) if (re.test(line)) hits.push({ line: i + 1, why, text: line.trim().slice(0, 120) });
  });
  return hits;
}

function selftest() {
  const plants = [
    ['grep -P', 'N=$(grep -cP "x" "$f")'],
    ['grep --perl-regexp', 'grep --perl-regexp x f'],
    ['declare -A', '  declare -A SEEN'],
    ['local -A', '  local -A SEEN'],
    ['mapfile', 'mapfile -t LINES < f'],
    ['case conversion', 'echo "${NAME,,}"'],
    ['[[ -v', 'if [[ -v FOO ]]; then :; fi'],
    ['|&', 'cmd |& tee log'],
    ['timeout', 'done < <(timeout 15 grep -rn x .)'],
    ['sed -i', "sed -i 's/a/b/' f"],
    ['date -d', 'date -d "1 day ago"'],
    ['stat -c', 'stat -c %s f'],
    ['find -printf', 'find . -name x -printf "%p"'],
  ];
  const clean = [
    '# grep -P is GNU only, so this comment names it',
    'grep -cP "$P" "$1" # portable: the fallback where perl is absent',
    'grep -rn -F "$X" .',
    'SEEN=$\'\\n\'',
    'if command -v timeout >/dev/null 2>&1; then timeout "$secs" "$@"; fi',
    "sed -i '' 's/a/b/' f # portable: BSD form with an empty suffix",
    'date -u +"%Y-%m-%dT%H:%M:%SZ"',
    'find "$R" -name "*.md" -newermt "60 seconds ago" -print',
  ];
  let miss = 0;
  for (const [label, line] of plants) {
    const ok = scan(line).length > 0;
    if (!ok) miss++;
    console.log(`${ok ? '  ok ' : ' MISS'}  plant caught: ${label}  expected: finding  actual: ${ok ? 'finding' : 'clean'}`);
  }
  for (const line of clean) {
    const n = scan(line).length;
    if (n) miss++;
    console.log(`${n ? ' MISS' : '  ok '}  control passes: ${line.slice(0, 60)}  expected: clean  actual: ${n ? 'finding' : 'clean'}`);
  }
  // The real hooks must read clean, or the check is aimed at nothing it can pass.
  const dir = mkdtempSync(join(tmpdir(), 'portability-'));
  try {
    const f = join(dir, 'plant.sh');
    writeFileSync(f, '#!/bin/bash\n  declare -A X\n');
    const r = runFiles([f], true);
    if (r !== 1) miss++;
    console.log(`${r === 1 ? '  ok ' : ' MISS'}  a planted file fails the run  expected: exit 1  actual: exit ${r}`);
  } finally { rmSync(dir, { recursive: true, force: true }); }
  const total = plants.length + clean.length + 1;
  console.log(`selftest: ${total - miss} of ${total} as expected`);
  return miss === 0;
}

function runFiles(files, quiet = false) {
  let found = 0;
  for (const f of files) {
    if (!existsSync(f)) { console.error(`shell-portability-check: no such file ${f}`); return 2; }
    for (const h of scan(readFileSync(f, 'utf8'))) {
      found++;
      if (!quiet) console.log(`${f}:${h.line}: ${h.why}\n    ${h.text}`);
    }
  }
  if (!quiet) console.log(found ? `${found} non-portable line(s) in ${files.length} file(s)` : `clean: ${files.length} hook(s), no GNU-only or bash 4 construct`);
  return found ? 1 : 0;
}

const args = process.argv.slice(2);
if (args[0] === '--selftest') process.exit(selftest() ? 0 : 1);
if (args.some((a) => a.startsWith('--'))) { console.error('usage: node shell-portability-check.mjs [file...] | --selftest'); process.exit(2); }
const files = args.length ? args : readdirSync(HERE).filter((f) => f.endsWith('.sh')).sort().map((f) => join(HERE, f));
if (!files.length) { console.error('shell-portability-check: no hooks found beside this script, which is a wrong root'); process.exit(1); }
process.exit(runFiles(files));
