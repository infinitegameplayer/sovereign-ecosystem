---
name: session-closeout
description: Use when wrapping up a session that made commits or governance changes, including when the work continues in a new session and needs a continuation prompt.
status: active
tier: foundational
contrast_tier: 1
---

# Session Closeout Skill

Purpose: Close a session fast, leave the breadcrumbs that future review actually uses, and never tax a working session for a record it does not need.

The durable trail already lives in three places: the git commit body (the backward record of what the session did), archived vault artifacts (plans, codices, their activity logs) and governance breadcrumbs annotated where each change happened. The Primer carries the forward handoff. Closeout feeds those trails. It does not duplicate them.

Trigger: a session that made commits or governance-level changes. **Skip rule:** a small session that only saves, files or commits one reference note closes with the commit alone, with no full Session Closeout. **On a short session that made a commit or two and no governance change, offer the close in one line at the end and run it only on the Sovereign's yes.** A longer session or one with governance changes closes in full, unasked.
Inputs: what shipped, what got touched, what comes next.
Outputs: breadcrumbs in the artifacts touched, a refreshed Primer, a light-touch Sovereign Command, a commit with a readable body.
Related Protocols/Codices: [[Council Chamber/Protocols/Session/Session Closeout Protocol]] (doctrine; this skill is operational authority), [[Council Chamber/Skills/Autonomous Improvement Session/SKILL]].

## The Close

Three actions. Target under 3 minutes. Every session runs this. There is no heavier tier. Action 0 gates it and action 4 follows it when the work continues.

### 0. The gate before the close: decisions are ruled first

The close does not start while a decision this session raised is still open. The order of a session's end is fixed:

1. The work finishes.
2. The report goes to the Sovereign: what was done, then the decisions, then what only their hands can do.
3. The session stops and waits for the rulings.
4. The rulings are executed and verified in this session.
5. Then this close runs, and then the continuation prompt.

Decisions are brought when the work is done, before the close, never after it. A report that ends in decisions and closes out in the same turn doubles the end: every ruling reopens a closed session and forces a second closeout.

What cannot be ruled in the session is breadcrumbed instead, each item with a one-line done-check (where to look, and what state means done), in the artifact where the next reader looks and in the Primer's Parked list. A decision that waits on something outside the session (a reply, a date, missing evidence) is a breadcrumb. A decision the Sovereign could make now is not.

### 1. Breadcrumbs wherever they belong

By close, most breadcrumbs are already laid as you worked. This is the final settle: capture what resolved late, plus the items that now warrant a breadcrumb in more than one place because the final shape is clear.

Write a one-line breadcrumb straight into every artifact this session directly touched or materially affected, in its own location. Pending Plans, codices, dashboards, notes, memory files. Not plans only. The breadcrumb lands where the next reader will look for it.

- **Scope boundary.** Artifacts this session directly touched go in-session, where the context is fresh. The exhaustive hunt for second-order staleness in parallel documents batches to the [[Council Chamber/Skills/Autonomous Improvement Session/SKILL]]. Direct touch is in-session. Ripple-chasing is batched.
- No separate reconciliation-summary section. The breadcrumb in the artifact is the reconciliation.
- For a Pending Plan touched this session, the breadcrumb is an activity-log line, an applicability change, a partial-implementation note or an evidence link. Do not change plan status without approval.

### 2. Refresh the Primer

Update `.runtime/primer.md`. This is the canonical forward handoff, the first thing your AI reads at session start. Refresh it after the breadcrumbs land, so it reflects the freshly-updated state of what you touched.

- **Stale-blocker purge first.** For each Parked item, check whether it references a plan now in `Vault (Archive)/Pending Plans/`. If yes, the plan is implemented. Drop the item. Resolved blockers left in place resurface as false signals every session until caught.
- Rewrite to the rolling horizon: **Most Alive Next Move**, **In Execution** (Pending Plans and work in motion, high signal), **Active Commitments** (dated actions within the near horizon), **Parked** (waiting on an external trigger or a Sovereign decision), **Session Opener**.
- Do not carry forward Current-State narrative or Completed-This-Session history. Those live in the commit body and the git history. Remove items that completed this session. Add new time-bound items that emerged.
- End with a **Session Opener** line: `Invoke AI Interface Activation. [one-line intent for next session, or "intent to be determined at session start."]` This carries the energy forward, not just the state.
- **Under a concurrent sibling, read before write.** If another session is active, re-read `.runtime/primer.md` immediately before editing so you build on the sibling's latest write rather than overwriting it.

**Then give Sovereign Command its light touch.** Sovereign Command is the minimal live-signal glance, not the handoff. The Primer carries the detail. Sovereign Command stays short. Two touches only: drop anything this session resolved, and shift the headline (Most Alive Next Move) if the lead moved. If neither changed, leave it. Removal means the words leave. Do not restate a finished item in the past tense; this surface orients attention, it does not record progress. The weekly review re-scans all source lanes as the safety net.

### 3. Commit with a readable body

Auto-commit. **The commit body carries 2-3 human-readable sentences:** what shipped (SHA or URL if relevant), the key decision, what comes next. This body is the always-on, searchable backward record. The commit plus the Primer plus the breadcrumbs are the record for an ordinary session. Weave a light touch of humor or a meta-awareness beat into the body when it fits. Mechanics in the Auto-commit section below.

No per-session narrative log is written. Git is the log. The commit body is the session record, and the Primer is the forward handoff. The template assumes a git-tracked vault, which is the reason git is wired into the build. A Sovereign who chooses not to git-track owns that tradeoff and adds their own record surface. Closeout does not bend a session surface into a log to cover for git's absence.

### 4. The continuation prompt, when the work continues

When the work visibly continues in a new session, the session ends without being asked in this order: finish the work, run this close, then hand over a paste-ready prompt for the fresh window. The Primer carries state to every session. The prompt carries surgical direction to the one session that picks this work up, so it opens already aimed.

**It fires when** a Pending Plan names its next sitting, a build stops mid-sequence, or the Sovereign says they will continue in a fresh window, and they can pick it up in their next working session. **It stays quiet when** the session closed its own loop and nothing specific follows. Then the closing line offers one in a single sentence rather than drafting it. When the next move is genuinely undetermined, the prompt is the opener plus the two or three live options, stated plainly.

**Timing test.** Before drafting, ask when the next sitting can open. If it waits on a date or something not yet done, skip the prompt and put a one-line "Next sitting" note in the plan or project note naming what it waits on and what to load. Name that note in the closing line. A prompt written for a sitting that cannot open yet goes stale.

**The shape:**

1. **The opener line.** `Invoke AI Interface Activation.` then the work named precisely (plan, sitting, site) and the model if the Sovereign named one.
2. **Context to load, and only this.** Exact paths, and the section or heading inside each file that matters. Name the section rather than the whole file whenever one exists. Name the working document and, when a skill is mid-run, the skill step it resumes at, so the new session does not have to search for its place.
3. **Already decided.** The rulings the next session inherits, one line each, so nothing gets re-litigated.
4. **Work, in dependency order.** Step 0 is ground truth before a word is written. Each step names what it waits on.
5. **Rules.** Only the constraints this work carries: lessons from the prior sitting, instruments to run, concurrency, model routing. Ecosystem-wide law is already loaded and is not restated.

Written for a reader with zero context. Paste-ready in a fenced block in the chat, after the closing line. A copy may also live in the plan, but the chat block is the delivery.

## The Context Mark

Either the Sovereign or the AI raises the context mark. The AI cannot see the context meter. It reads the work instead: past about 40 tool calls, or after a compaction, it names at the next phase boundary what remains and whether that fits in this session or rides a continuation prompt. When the Sovereign names a reading at or under half, the AI offers the close at the next boundary rather than opening new work. Together they choose between wrapping with breadcrumbs for a follow-on session and finishing in this one. When little work remains and the context is good, finishing here is fine.

**Close before a long pause (v3.27.0).** When the work is at a natural break (a unit committed, a pull request posted, a plan step done) and a long pause is coming, the AI offers the close before the pause. A session picked up again after a long gap usually pays to load its whole context again, and a continuation prompt starts lighter.

## The Session Log Index (historical)

Any session logs already in `Vault (Archive)/Session Logs/` are a frozen historical archive. No new per-session narrative logs are written. Recent activity lives in the git commit bodies, which is what the weekly review and the Weekly Story now read. The index is left as-is, a record of the pre-slim era. Nothing appends to it going forward.

## Reconciliation Escalation (rare, not a mode)

Reconciliation of what this session touched is action 1, inline, where freshness keeps it accurate. For a genuinely large session (6 or more plans touched) or when the Sovereign says "full reconciliation," escalate: dispatch parallel workers, each independent, holding proposals for one approval gate.

- **Worker A: Pending Plan Reconciliation.** Read `Council Chamber/Pending Plans/Index.md` as the pre-filter. Read only plans named in this session or marked touched recently. Draft breadcrumb updates. No status changes. Proposal-only.
- **Worker B: Inadvertent Completions Sweep.** Scan quests and intake for items this session completed or retired. Proposal-only.
- **Worker C: Inbox + Consult Closeout Sweep.** Process deferred activations, consults that produced downstream artifacts. Proposal-only.

This is an escalation tool on the shelf, not a standing choice every close. The old lightweight-versus-full mode binary is retired.

## Plan Exit-Criteria Verification (conditional)

If this session advanced a Pending Plan (any session ending with an `implementation_state` advance and a Session Boundary Block), read the plan's exit-criteria block for that session and verify each criterion against actual evidence. Do not accept a self-reported "all criteria met." For each criterion, name the specific file, commit, script output or live test that verifies it. If a criterion cannot be verified, flag it as pending and either address it now or move it to the next session's scope. This is the gate between "I think it landed" and "it is demonstrably landed."

## Auto-commit (mandatory, concurrency-aware)

After the Primer is refreshed, reconcile against any concurrent session, stage this session's work, commit with a themed message and a readable body, and report. No ask. Push only if your ecosystem's vault has a configured remote and the Sovereign has authorized push at closeout. Many ecosystems keep the vault local-durability only.

**a. Concurrency check (before staging).** A sibling session can leave uncommitted work in the tree. A blind `git add -A` sweeps it into this commit under the wrong message. Check first:

```bash
git -C "<your vault path>" log --oneline -8
git -C "<your vault path>" status --short
```

Compare current HEAD to the HEAD you saw at session start.

**b. Solo path (no sibling active and HEAD unchanged since start).** Use the convenient sweep, then unstage transient runtime files your setup generates:

```bash
git add -A
git reset HEAD -- <transient runtime files, e.g. editor workspace state, local settings>
```

**c. Concurrent path (a sibling is or was active, or HEAD moved).** Do not `git add -A`. Do not stage at all. Commit the named paths directly, so this session's files never sit in the shared index where a sibling's commit can take them. Files dirty in the tree that this session did not touch belong to the sibling. When in doubt whether a dirty file is yours, it is not.

```bash
git commit -m "Session Closeout YYYY-MM-DD-X: <title>" -m "<2-3 readable sentences>" -- "path/one.md" "path/two.md"   # this session's files only
```

A pathspec commit cannot reach an untracked file. Git errors with `pathspec ... did not match any file(s) known to git` and the whole commit fails. For each new file, put that specific path in the index first, then commit in the same command sequence:

```bash
git add -- "new/file/one.md" "new/file/two.md"     # only this session's new files
git commit -m "..." -m "..." -- <all this session's paths, new and modified>
```

Never `git add -A` or `git add .` on the concurrent path, because both sweep the sibling's work into the index. Staging is a window of exposure in both directions: a sibling's commit can also carry your staged files into the ledger under its own message. A pathspec commit reads the working tree for the named paths and never leaves them in the index.

**If a sibling's commit carries your files anyway:** do not amend and do not revert. Verify the files landed intact (`git diff HEAD -- <paths>` returns empty), then write this session's readable body as its own commit and name the SHA that actually carries the files.

**d. Solo path commit.** Commit only if something is staged. The body is the readable 2-3 sentence summary:

```bash
git diff --cached --quiet || git commit -m "Session Closeout YYYY-MM-DD-X: <title>" -m "<2-3 readable sentences: what shipped, key decision, what's next>"
```

**Failure handling:** if the commit fails (pre-commit hook, signing), do not amend or bypass. Surface the failure, name the cause, let the Sovereign decide.

**Closing line.** After the commit succeeds, conclude to the Sovereign with one line: *Today's harvest is closed out. The next move queues.* Single line, no flourish.

## Model Routing

Set `model` explicitly on every Agent call. Escalation workers (A/B/C) run Sonnet, the default for workers. See your routing codex for escalation criteria.

## Refinements

**Single lean close with the Primer surface (ported from the source ecosystem).** The skill previously ran a lightweight-versus-full mode binary and wrote a standardized per-session log to `Vault (Archive)/Session Logs/` plus an Index append on every close. Rewritten to a single three-action close: breadcrumbs anywhere, then refresh the Primer, then commit with a readable body. The Primer is the canonical forward handoff (introduced as its own surface in this update), so the close has somewhere to land the rolling horizon without bloating Sovereign Command, which stays the minimal live-signal glance and gets only a light touch. The per-session narrative log was removed entirely. Git is the log: the commit body is the backward session record. There is no non-git fallback, because the template assumes a git-tracked vault and does not bend a session surface into a log. The Session Logs directory and its index became a frozen historical archive. Breadcrumb scope widened from plans-only to any artifact directly touched. The lightweight-versus-full binary retired; the three-worker reconciliation became an escalation tool. A concurrency-aware staging split (solo versus concurrent) was added for ecosystems that run sessions in parallel. Deep cross-document propagation and stale-blocker sweeps routed to the Autonomous Improvement Session.

## Contrast Layer Integration (Mandatory)
Tier: 1 (foundational).
- Include contrast fields in frontmatter for foundational updates.
- Store deeper contrast reasoning in the footer block when needed.
- Primary body remains affirmative.

<!--
Internal Contrast Layer
- Three surfaces, three jobs: the Primer is the forward handoff, Sovereign Command is the live glance, the git commit body is the backward record. The closeout refreshes the first, lightly touches the second, writes the third.
- The per-session log was a habit serving a lookup that almost never fired. The commit body carries the summary the lookup wanted.
- No non-git fallback. Git is the log. Bending Sovereign Command into a session capsule would betray what it is for.
-->

> Also installs standalone from https://www.infinitegameos.io/skills/session-closeout (dual-distribution: this copy lives in your vault, the public plugin updates independently).
