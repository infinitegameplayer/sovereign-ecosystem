// outward-gate.mjs
// The Outward Gate. An act that leaves your vault (a post, a send, a deploy, a change
// on a connected service) asks the Sovereign first, on the two surfaces no other hook
// covers: connected-service tools (mcp__*) and the shell scripts that reach outside.
//
// Why it exists: the MCP servers this template recommends (.mcp.json.example, the
// Obsidian MCP Bridge path) are reachable by tool calls no PreToolUse matcher
// watched. A sentence in a prompt is a request. This hook is a wall.
//
// Pattern from Vektoris-AI/company-brain-starter finance-gate.py (MIT): "A sentence
// in a prompt is a request. This hook is a wall." Consent marker from
// Nocode-Cyclope/dual-brain wiki_ask_guard.py (MIT): consent is recorded only after
// the call actually ran, so a denied call can never set it.
//
// Consent is once per service per session. The first outward act on a service asks;
// later acts on that service in the same session pass, deploys and deletes included.
//
// QUIET ACTS (v3.20.0). A built-in CLI deploy (fly deploy, wrangler deploy, vercel
// deploy or promote, npm run deploy) is quiet: logged, never asked and never recorded
// as consent. A deploy is the act you asked your AI to do, and in auto mode an ask on
// every deploy is a click with nothing to decide. Secret writes still ask. Because a
// quiet deploy records no consent, it never opens the door to a secret write on the
// same service, and when one command holds a quiet act and an asking act, the asking
// act wins.
//
// PreToolUse
//   mcp__<server>__<tool>  The tool's leading verb decides. A read verb passes in
//                          silence, which leaves the normal permission flow in place.
//                          A server listed in openServers passes whole, and so does
//                          a server launched with --read-only in .mcp.json, read on
//                          every call so removing the flag closes the door again.
//                          Anything else, an unknown server or verb included, is
//                          outward.
//   Bash, PowerShell       Outward when the command runs a script named in
//                          outwardScripts, runs a CLI deploy or secret write
//                          (OUTWARD_COMMANDS, built in), or runs a command named
//                          in outwardCommands, unless that command segment carries
//                          --dry-run as a bare word.
//   Outward with no consent for its service this session: print permissionDecision
//   "ask". Per the hooks reference, an ask forces a prompt in auto mode too.
// PostToolUse
//   The call ran, so the Sovereign said yes (or no prompt was needed). Record the
//   service in .runtime/outward-consent/<session>.json.
//
// CONFIGURATION. Both lists default empty. To use them, copy
// outward-gate.config.example.json to outward-gate.config.json beside this file and
// edit it. Shape:
//   { "openServers": ["my-local-server"],
//     "outwardScripts": { "send-newsletter": "resend" },
//     "outwardCommands": { "firebase deploy": "firebase" } }
// openServers: MCP server names that pass whole (servers that never leave your
// machine). outwardScripts: script basename (no .mjs) mapped to the service it reaches.
// outwardCommands: a command's leading words mapped to the service it reaches, for a
// deploy tool the built-in list does not name. Matched as whole words, so
// "firebase deploy" asks and "firebase deploy:list" passes.
// A missing config file means the defaults (nothing open, no scripts named). A config
// that exists but does not parse, or has the wrong shape, FAILS CLOSED: exit 2 with the
// reason on stderr. A broken config silently reverting to an empty script list would
// open the gate on every named script, so the call is held until the file is repaired.
// Write and Edit are never matched, so the repair is always possible. The
// OUTWARD_GATE_CONFIG environment variable points the gate at a config elsewhere
// (the self-test uses it).
//
// FAILS CLOSED. A payload that is not a JSON object, or any exception, exits 2,
// which blocks the call with the reason on stderr. The registration also carries
// onFailure "block". Write and Edit are never matched, so a broken gate always
// leaves a door to repair it.
//
// What this does not cover: a script outside outwardScripts and a command outside
// OUTWARD_COMMANDS and outwardCommands pass. The lists are the gate's scope, and
// hooks-selftest pins its behavior.
//
// Proven by: hooks-selftest.mjs (outward-gate cases). Run it after ANY edit here.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, rmSync, appendFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const VAULT = (process.env.SOVEREIGN_VAULT_ROOT || process.cwd()).replace(/\\/g, '/').replace(/\/+$/, '');
const CONSENT_DIR = join(VAULT, '.runtime', 'outward-consent');
const LOG = join(VAULT, '.runtime', 'outward-gate.log');
const CONFIG = process.env.OUTWARD_GATE_CONFIG || join(HERE, 'outward-gate.config.json');
const PRUNE_MS = 7 * 86400000;

// find and download added in v3.21.0: a find_* or download_* tool only reads.
const READ_VERBS = new Set(['get', 'list', 'search', 'read', 'query', 'count', 'aggregate', 'introspect', 'filter', 'find', 'download']);

// A server launched with --read-only in .mcp.json cannot write, whatever its tools
// are called, so it passes whole (v3.20.0). Read from the config on every call rather
// than listed in this file, so removing the flag closes the door again with no edit
// here. An unreadable .mcp.json yields no read-only servers, which fails toward ask.
function readOnlyServers() {
  try {
    const cfg = JSON.parse(readFileSync(join(VAULT, '.mcp.json'), 'utf8'));
    return new Set(Object.entries(cfg.mcpServers || {})
      .filter(([, v]) => Array.isArray(v && v.args) && v.args.includes('--read-only'))
      .map(([k]) => k));
  } catch { return new Set(); }
}

// CLI deploys and secret writes, on for every install (v3.19.0). The command start is
// the line start or a shell separator, so "cd app && npx wrangler deploy" is read.
// npm run deploy ends at a word boundary that excludes ':', so deploy:check passes.
// Secret writes ask. Deploys are quiet since v3.20.0 (see QUIET ACTS above).
const CMD_START = `(^|[\\s;&|("'])`;
const CMD_END = `(?=$|[\\s;&|)"'])`;
const OUTWARD_COMMANDS = [
  { re: new RegExp(`${CMD_START}(fly|flyctl)(\\.exe)?\\s+secrets\\s+(set|unset|import)\\b`, 'i'), service: 'fly' },
  { re: new RegExp(`${CMD_START}(npx\\s+)?wrangler(\\.cmd)?\\s+secret\\s+(put|delete|bulk)\\b`, 'i'), service: 'cloudflare' },
  { re: new RegExp(`${CMD_START}(npx\\s+)?vercel(\\.cmd)?\\s+env\\s+(add|rm|remove|update)\\b`, 'i'), service: 'vercel' },
  { re: new RegExp(`${CMD_START}(fly|flyctl)(\\.exe)?\\s+deploy\\b`, 'i'), service: 'fly', quiet: true },
  { re: new RegExp(`${CMD_START}(npx\\s+)?wrangler(\\.cmd)?\\s+(deploy|publish|versions\\s+deploy)\\b`, 'i'), service: 'cloudflare', quiet: true },
  { re: new RegExp(`${CMD_START}(npx\\s+)?vercel(\\.cmd)?\\s+(deploy|--prod|promote)\\b`, 'i'), service: 'vercel', quiet: true },
  { re: new RegExp(`${CMD_START}npm\\s+run\\s+deploy${CMD_END}`, 'i'), service: 'deploy', quiet: true },
  // GitHub CLI writes (v3.27.0). A comment, release, gist, secret or raw REST
  // write through gh reached GitHub with no gate in the way, since no entry named
  // a gh verb. These ask once per session as one service, github. The pull request
  // verbs a working session runs every time (create, merge, edit, ready, close,
  // reopen) and issue edit and close are quiet: logged, never asked. Reads pass in
  // silence: view, list, diff, checks, status, run view and watch, a bare gh api.
  { re: /(^|[\s;&|("'])gh(\.exe)?\s+(issue\s+(create|comment|reopen|delete|transfer|lock|unlock|pin|unpin|develop)|pr\s+(comment|review)|repo\s+(create|delete|edit|rename|archive|unarchive|fork|sync|set-default|deploy-key\s+(add|delete))|release\s+(create|delete|delete-asset|edit|upload)|gist\s+(create|edit|delete|rename)|secret\s+(set|delete|remove)|variable\s+(set|delete)|workflow\s+(run|enable|disable)|run\s+(rerun|cancel|delete)|label\s+(create|edit|delete|clone)|cache\s+delete|ssh-key\s+(add|delete)|gpg-key\s+(add|delete))\b/i, service: 'github' },
  // gh api writes: an explicit write method, or a field or input flag with no
  // explicit GET (gh api turns a request with fields into a POST by itself).
  { re: /(^|[\s;&|("'])gh(\.exe)?\s+api\b[^\n]*?\s(-X\s*|--method[\s=]+)["']?(POST|PUT|PATCH|DELETE)\b/i, service: 'github' },
  { re: /(^|[\s;&|("'])gh(\.exe)?\s+api\b(?![^\n]*\s(-X\s*|--method[\s=]+)["']?GET\b)[^\n]*?\s(-f|-F|--field|--raw-field|--input)(?=[\s=]|$)/i, service: 'github' },
  { re: /(^|[\s;&|("'])gh(\.exe)?\s+(pr\s+(create|merge|edit|ready|close|reopen)|issue\s+(edit|close))\b/i, service: 'github', quiet: true },
];

// Throws on a config that exists but is unusable; the caller turns that into exit 2.
function loadConfig() {
  const empty = { openServers: new Set(), outwardScripts: {}, outwardCommands: [] };
  if (!existsSync(CONFIG)) return empty;
  let j;
  try { j = JSON.parse(readFileSync(CONFIG, 'utf8')); } catch (e) { throw new Error(`config ${CONFIG} does not parse (${e.message})`); }
  if (!j || typeof j !== 'object' || Array.isArray(j)) throw new Error(`config ${CONFIG} is not a JSON object`);
  const open = j.openServers === undefined ? [] : j.openServers;
  const scripts = j.outwardScripts === undefined ? {} : j.outwardScripts;
  if (!Array.isArray(open) || !open.every((s) => typeof s === 'string')) throw new Error(`config ${CONFIG}: openServers must be an array of strings`);
  if (!scripts || typeof scripts !== 'object' || Array.isArray(scripts) || !Object.values(scripts).every((s) => typeof s === 'string')) {
    throw new Error(`config ${CONFIG}: outwardScripts must be an object mapping script name to service name`);
  }
  const commands = j.outwardCommands === undefined ? {} : j.outwardCommands;
  if (!commands || typeof commands !== 'object' || Array.isArray(commands)
    || !Object.entries(commands).every(([k, s]) => typeof s === 'string' && k.trim() !== '')) {
    throw new Error(`config ${CONFIG}: outwardCommands must be an object mapping a command to service name`);
  }
  const outwardCommands = Object.entries(commands).map(([words, service]) => ({
    re: new RegExp(`${CMD_START}${words.trim().split(/\s+/).map(escapeRe).join('\\s+')}${CMD_END}`, 'i'),
    service,
  }));
  return { openServers: new Set(open), outwardScripts: scripts, outwardCommands };
}

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// Splits a shell command on unquoted ; & | and line breaks. Each segment keeps its
// own text for the matchers and records whether it carries --dry-run as a bare word
// outside quotes. Through v3.23.0 the flag was read across the whole command, so
// `send-newsletter.mjs --dry-run && send-newsletter.mjs --live` passed with no ask.
// Kept inline rather than imported, so this fail-closed gate loads no other file.
// An unclosed quote keeps the rest of the command in one segment, which can only
// add matches, never hide one.
function shellSegments(cmd) {
  const out = [];
  let text = '';
  let word = '';
  let quoted = false;
  let q = null;
  let dry = false;
  const endWord = () => { if (!quoted && word === '--dry-run') dry = true; word = ''; quoted = false; };
  const endSeg = () => { endWord(); if (text.trim()) out.push({ text, dry }); text = ''; dry = false; };
  for (const c of cmd) {
    if (q) { text += c; if (c === q) q = null; else word += c; continue; }
    if (c === '"' || c === "'") { q = c; quoted = true; text += c; continue; }
    if (c === ';' || c === '&' || c === '|' || c === '\n' || c === '\r') { endSeg(); continue; }
    text += c;
    if (c === ' ' || c === '\t') { endWord(); continue; }
    word += c;
  }
  endSeg();
  return out;
}

// A segment that only reads text: its command is one of these and it carries no
// command or process substitution, so a script name inside it is an argument, never
// a run. Through v3.26.1 a grep that only named a configured send script asked as if
// it sent, and an unattended run waiting on that ask stalls (v3.26.2). find, xargs,
// sed and git stay out of the set: each can run a command of its own.
const READ_ONLY_CMDS = new Set(['grep', 'egrep', 'fgrep', 'rg', 'ls', 'cat', 'head', 'tail', 'wc', 'echo']);
function readOnlySegment(text) {
  if (/\$\(|`|<\(|>\(/.test(text)) return false;
  const words = text.trim().split(/\s+/).filter((w) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(w));
  const cmd = (words[0] || '').replace(/^["']|["']$/g, '');
  return READ_ONLY_CMDS.has(cmd);
}

function classify(payload, cfg) {
  const tool = String(payload.tool_name || '');
  const m = tool.match(/^mcp__(.+?)__(.+)$/);
  if (m) {
    const [, server, name] = m;
    if (cfg.openServers.has(server)) return null;
    if (readOnlyServers().has(server)) return null;
    // Some connectors name their tools after themselves first (claude_ai_Slack's
    // slack_list_user_channels), so the verb is the word after the service's own name.
    // Without this, every such read asked as an outward act. A send still reads as
    // "send" and still asks (v3.21.0).
    const own = server.split('_').pop().toLowerCase();
    const bare = name.toLowerCase().startsWith(`${own}_`) ? name.slice(own.length + 1) : name;
    const words = bare.toLowerCase().split(/[_-]/);
    // A compound name reads only if every verb after an "and" reads too, so
    // find_and_replace still asks.
    const verbs = [words[0], ...words.flatMap((w, i) => (w === 'and' && words[i + 1] ? [words[i + 1]] : []))];
    if (verbs.every((v) => READ_VERBS.has(v))) return null;
    return { service: server, act: name, quiet: false };
  }
  if (tool === 'Bash' || tool === 'PowerShell') {
    const cmd = String((payload.tool_input || {}).command || '');
    // Collect every outward act in the command; an asking act outranks a quiet one.
    // A dry run excuses only its own segment, and only as a bare word outside quotes.
    const hits = [];
    for (const seg of shellSegments(cmd)) {
      if (seg.dry || readOnlySegment(seg.text)) continue;
      for (const [script, service] of Object.entries(cfg.outwardScripts)) {
        if (new RegExp(`(^|[\\\\/\\s"'])${escapeRe(script)}\\.mjs\\b`).test(seg.text)) hits.push({ service, act: `${script}.mjs`, quiet: false });
      }
      for (const { re, service, quiet } of [...OUTWARD_COMMANDS, ...cfg.outwardCommands]) {
        const hit = seg.text.match(re);
        if (hit) hits.push({ service, act: hit[0].trim().replace(/^[;&|("']+/, ''), quiet: Boolean(quiet) });
      }
    }
    return hits.find((h) => !h.quiet) || hits[0] || null;
  }
  return null;
}

function safeSession(id) { return String(id || 'no-session').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 80); }

function consentFile(session) { return join(CONSENT_DIR, `${safeSession(session)}.json`); }

function readConsent(session) {
  const f = consentFile(session);
  if (!existsSync(f)) return [];
  try { const j = JSON.parse(readFileSync(f, 'utf8')); return Array.isArray(j.services) ? j.services : []; } catch { return []; }
}

function log(line) {
  try {
    mkdirSync(dirname(LOG), { recursive: true });
    appendFileSync(LOG, `[${new Date().toISOString()}] ${line}\n`, 'utf8');
  } catch { /* the decision stands without its log line */ }
}

function prune() {
  if (!existsSync(CONSENT_DIR)) return;
  const now = Date.now();
  for (const n of readdirSync(CONSENT_DIR)) {
    const p = join(CONSENT_DIR, n);
    try { if (now - statSync(p).mtimeMs > PRUNE_MS) rmSync(p, { force: true }); } catch { /* next run tries again */ }
  }
}

function run(payload) {
  const event = payload.hook_event_name;
  const hit = classify(payload, loadConfig());
  if (!hit) return;
  const session = payload.session_id;

  // A quiet act is logged once, before it runs, and never asks or records consent.
  if (hit.quiet) {
    if (event !== 'PostToolUse') log(`quiet ${safeSession(session)} ${hit.service} (${hit.act})`);
    return;
  }

  if (event === 'PostToolUse') {
    const services = readConsent(session);
    if (!services.includes(hit.service)) {
      mkdirSync(CONSENT_DIR, { recursive: true });
      writeFileSync(consentFile(session), JSON.stringify({ services: [...services, hit.service] }, null, 2) + '\n', 'utf8');
      log(`consent ${safeSession(session)} ${hit.service} (${hit.act})`);
    }
    prune();
    return;
  }

  if (readConsent(session).includes(hit.service)) return;
  log(`ask ${safeSession(session)} ${hit.service} (${hit.act})`);
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `Outward Gate: outward act on ${hit.service} (${hit.act}). The Sovereign's yes covers ${hit.service} for the rest of this session.`,
    },
  }));
}

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { raw += c; });
process.stdin.on('end', () => {
  let j;
  try { j = JSON.parse(raw); } catch { j = undefined; }
  if (!j || typeof j !== 'object' || Array.isArray(j)) {
    process.stderr.write('outward-gate: the hook payload is not a JSON object, so the call is held (fails closed).\n');
    process.exit(2);
  }
  try {
    run(j);
  } catch (e) {
    process.stderr.write(`outward-gate: ${(e && e.message) || e}. The call is held (fails closed).\n`);
    process.exit(2);
  }
});
