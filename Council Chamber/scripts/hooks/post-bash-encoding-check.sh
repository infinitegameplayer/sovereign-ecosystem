#!/bin/bash
# post-bash-encoding-check.sh
# PostToolUse hook: mojibake / encoding corruption detection.
#
# Fires after Bash and PowerShell operations. Scans .md files in the vault
# modified in the last sixty seconds for the byte signatures left when a script
# reads a UTF-8 file as Windows-1252 and writes it back. Non-blocking: it reports
# the damage as a warning so it is caught before it spreads.
#
# Root cause this catches: PowerShell (or any tool) reading a UTF-8 file without
# an explicit encoding, then writing it back as UTF-8. Non-ASCII characters get
# double-encoded. An em dash becomes â€ followed by a curly right double quote,
# a curly apostrophe becomes â€™, and so on.
# The standing rule this enforces: any PowerShell file operation uses an explicit
# UTF-8 encoding. Never Get-Content or Set-Content without one on a file that
# holds non-ASCII text.
#
# PowerShell is the tool that CAUSES this, so PowerShell is a tool this hook must
# watch. Register it on Bash AND PowerShell in settings. A detector registered on
# Bash alone is structurally blind to the very tool it exists to catch.
#
# Configuration: set VAULT_ROOT to the absolute path of your vault root.
# Example:
#   VAULT_ROOT="/Users/yourname/Documents/MyEcosystem"
#   VAULT_ROOT="C:/Users/yourname/Documents/MyEcosystem"

# ── CONFIGURE THIS ──────────────────────────────────────────────────────────
VAULT_ROOT="${SOVEREIGN_VAULT_ROOT:-}"
# ────────────────────────────────────────────────────────────────────────────

INPUT=$(cat)

# With VAULT_ROOT unset, fall back to the working directory, which is the vault
# root when hooks run under the AI interface. A guard with no configuration
# should narrow to the working directory, never widen to the whole disk.
SCOPE_ROOT="${VAULT_ROOT:-$PWD}"
LOG_FILE="$SCOPE_ROOT/.runtime/encoding-check.log"

# grep -P refuses to run under a locale it cannot confirm is UTF-8, and the hook
# environment often leaves the locale unset. Piped through 2>/dev/null below, that
# error would disappear silently and the mojibake pattern would never run: a
# swallowed error read as a clean scan. Pin the locale so the match is real.
export LC_ALL=C.UTF-8

TOOL_NAME=$(printf '%s' "$INPUT" | node -e "
  var d = '';
  process.stdin.on('data', function(c) { d += c; });
  process.stdin.on('end', function() {
    try {
      var j = JSON.parse(d);
      console.log(j.tool_name || '');
    } catch(e) {
      console.log('');
    }
  });
")

# Check after Bash and PowerShell calls. PowerShell is the tool that causes the
# corruption, so it is not optional.
if [[ "$TOOL_NAME" != "Bash" && "$TOOL_NAME" != "PowerShell" ]]; then
  exit 0
fi

# Find .md files modified in the last 60 seconds within the vault. .git and
# node_modules are pruned, never walked: -not -path only hid them from the output
# while find still walked every file inside them, which made the hook slow after
# every shell call in a vault holding a project with its dependencies (v3.21.0).
# .github is pruned as well (v3.26.2): the CHANGELOG and an update package quote
# these signatures to describe this hook, and the update script rewrites both, so
# every shell call in the minute after an update warned of damage that was a quote.
MODIFIED=$(find "$SCOPE_ROOT" \( -name .git -o -name node_modules -o -name .github \) -prune -o \
  -name "*.md" -newermt "60 seconds ago" -print \
  2>/dev/null)

if [[ -z "$MODIFIED" ]]; then
  exit 0
fi

# Known mojibake signatures (UTF-8 read as Windows-1252 then re-encoded).
# â€ plus a right double quote (U+201D) = em dash, â€™ = right single quote,
# â€œ = left double quote, â€ plus U+009D = right double quote, âœ plus a left
# double quote (U+201C) = checkmark, â€¦ = ellipsis.
#
# The em dash and checkmark signatures end in a CURLY quote, written below as
# \x{201D} and \x{201C}. Through v3.21.0 both ended in a straight quote ("),
# which is not what the damage leaves, so the hook was blind to a corrupted em
# dash, the most common case. The selftest planted the same straight quote and
# passed. Its plants are now the real bytes of a Windows-1252 round trip.
PATTERN='â€\x{201D}|â€™|â€œ|â€\x9d|âœ\x{201C}|â€¦|Ã¢|Ã©|Ã¨|Ã¼'

# Count lines matching PATTERN in one file. grep -P is GNU only: a stock Mac's
# grep has no -P, the error went to /dev/null and every count read 0, so through
# v3.26.1 this hook never warned on a Mac. perl reads the same pattern on every
# platform; GNU grep -P stays as the fallback where perl is absent. (v3.26.2,
# reported with a tested fix from a stock Mac in issue #1.)
count_mojibake() {
  if command -v perl >/dev/null 2>&1; then
    perl -CSDA -e 'my ($p, $f) = @ARGV; open(my $h, "<", $f) or exit; my $n = 0; while (<$h>) { $n++ if /$p/ } print $n' "$PATTERN" "$1" 2>/dev/null
  else
    grep -cP "$PATTERN" "$1" 2>/dev/null # portable: the fallback where perl is absent
  fi
}

FOUND=""
while IFS= read -r file; do
  # grep -c prints "0" and still exits 1 on a no-match file, so a trailing
  # "|| echo 0" would append a second line. Default with parameter expansion.
  HITS=$(count_mojibake "$file")
  HITS=${HITS:-0}
  if [[ "$HITS" -gt 0 ]]; then
    FOUND="$FOUND\n  $file ($HITS occurrence(s))"
  fi
done <<< "$MODIFIED"

if [[ -n "$FOUND" ]]; then
  # The warning goes out as additionalContext, the only PostToolUse channel the
  # AI reads. Through v3.21.0 it was plain stdout on exit 0, which reaches the
  # debug log and never the AI (see emit-context.mjs). Without the helper it
  # falls back to plain stdout rather than saying nothing.
  HOOK_DIR=$(cd "$(dirname "$0")" && pwd)
  {
    echo "--- Encoding Corruption Detected ---"
    echo "[WARN] Mojibake signatures found in recently modified files:"
    printf "%b\n" "$FOUND"
    echo ""
    echo "A tool likely read UTF-8 as Windows-1252 and wrote it back."
    echo "Fix: restore from git, or reverse with a cp1252 byte decode."
    echo "Prevention: always set an explicit UTF-8 encoding in PowerShell."
    echo "------------------------------------"
  } | if [[ -f "$HOOK_DIR/emit-context.mjs" ]]; then node "$HOOK_DIR/emit-context.mjs"; else cat; fi

  mkdir -p "$SCOPE_ROOT/.runtime" 2>/dev/null
  TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ" 2>/dev/null || echo "unknown")
  {
    echo "[$TIMESTAMP] $TOOL_NAME: mojibake signatures found in recently modified files:"
    printf "%b\n" "$FOUND"
  } >> "$LOG_FILE" 2>/dev/null
fi

exit 0
