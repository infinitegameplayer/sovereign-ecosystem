---
name: Engineering Codex
type: codex
status: template
created:
authority: canonical for all code work in this ecosystem
scope: every code repo in your ecosystem, plus this vault's Council Chamber/scripts directory
source: Compound Engineering Source Harvest (EveryInc/compound-engineering-plugin, MIT), synthesized against ecosystem governance
links: "[[Council Chamber/Governance/Constitution - Sovereign Ecosystem]], [[Council Chamber/Protocols/Planning/Pending Plan Implementation Protocol]], [[Council Chamber/Protocols/Governance/Repo Context Architecture Protocol]], [[Council Chamber/Skills/Source Harvest/SKILL]], [Systematic Debugging](https://infinitegameos.io/skills/systematic-debugging)"
---

# Engineering Codex

Canonical authority for how this ecosystem plans, builds, verifies, reviews, refines, polishes and compounds code. Consult before any build session on a code repo in your ecosystem. If your ecosystem maintains a separate web and AI discoverability standard, that stays canonical for those standards; this codex governs the engineering practice that produces the code those standards apply to.

Scope: every code repo in your ecosystem and the scripts under this vault's `Council Chamber/scripts/` directory. Not vault-only or governance-only work, which the Pending Plan protocols already govern.

**Path convention in this codex.** A path written repo-relative (`docs/solutions/`, `CLAUDE.md`) means *inside whichever code repo you are working in*, and it resolves in each of them separately. A path written from a vault container (`Council Chamber/...`) is vault-relative. This codex is the one document that lives in the vault and legislates for the repos outside it, so the two are named apart deliberately.

## The Compounding Law

Structure the work so each unit makes the next one easier.

The cycle is Plan, Build, Verify, Review, Refine, Polish, Compound. The last stage returns to the first: a learning written at the end of one cycle is read as grounding at the start of the next. A cycle that ends without a durable learning has spent effort and banked nothing. That return arrow is the whole point, and it is the one thing most engineering practice lacks.

This ecosystem is not a software company. It is refusing to rediscover the same lesson twice.

This law is combinatorial evolution in engineering clothes. Each finished unit becomes a building block for the next, which is how a collective bootstraps from few elements to many. The corollary is the part teams forget: every build opens its own next puzzle, and that is health rather than failure. An honest cycle expects each solved thing to generate its successor and plans for the lineage it opens.

## I. Plan

The plan is a decision artifact. Progress lives in git and in the session, never in the plan body.

**One evolving document.** Requirements and implementation live in one file with a readiness field, never in two files that drift apart. A requirements doc and a separate plan doc will diverge, and the divergence is silent.

**The traceability spine.** Every plan carries stable identifiers that survive edits:

| ID | What it names |
|---|---|
| `R#` | A requirement. What must be true. |
| `U#` | An implementation unit. A chunk of work. |
| `F#` | A key flow. Trigger, steps, outcome. |
| `AE#` | An acceptance example. A concrete input and its expected output. |

The chain runs `R# → U# → test scenario → verification row`. Nothing in the plan is untraceable back to a requirement, and no requirement lacks at least one unit and one test scenario referencing it. "Did I actually build R7" becomes a grep rather than a memory exercise.

**Stable IDs are never renumbered.** Reordering keeps old IDs in the new order. Splitting keeps the original ID on the original concept and gives the fragment the next unused number. Deletion leaves a gap. The tidy-the-list impulse during a late edit is the single most likely way to silently break every downstream reference.

**The Verification Contract.** A table mapping each named gate to the command that proves it and the units it covers. Written at plan time, not discovered at ship time.

**The Definition of Done.** The Verification Contract restated as prose the implementer reads last.

**The scoping checkpoint.** Before expensive work begins, state the scope and the real forks, and pause. The governing question:

> Would the Sovereign need to look at code to evaluate this? If yes, it is plan-body content. Cut it.

This is the fix for a real drift: handing the Sovereign implementation detail they have no basis to evaluate and asking them to approve it. Their job is to redirect forks, not to validate every implementation consequence of a fork they have already agreed to.

**Deferred to Follow-Up Work.** Tangential "while we're here" ideas go to their own subsection. Never into an active unit. This is the compound-opportunity sweep, applied at plan time.

**A fence counts every door.** A plan that keeps a category of content inside one room lists every way the content could leave it before naming the check: each route that reads it, each prompt the system builds out of stored rows and each write that a later session loads. An edit that answers with the body is a read. The category's mark lives on the rows that hold the content, set when they are written, never looked up through a link that can dangle once its parent is deleted.

## II. Build

**The idempotency check.** Before starting any unit, verify whether the work is already present and matches intent. It may have shipped in a prior session or on a prior branch. Verify, mark complete, move on. Never silently reimplement.

**Evidence Strategy, chosen before the edit.** Before changing any behavior-bearing code, choose one:

1. An existing test already fails for this reason.
2. An existing test asserts the wrong thing and gets updated.
3. An over-mocked test gets strengthened to prove the real chain.
4. A new focused test is written and observed failing for the right reason.
5. A deliberate no-test exception, recorded with the replacement verification.

The gate: **do not write the test and the implementation in the same step, and never skip watching the new test fail for the expected reason before implementing.** A test written after the code, to match the code, proves only that the code is the code.

**The reasons to skip the gate, answered.** Each line on the left is a reason an agent gives itself for writing the code first. Each answer holds the gate.

| The reason given | The answer |
|---|---|
| "Too simple to test." | Simple code breaks. The test takes a minute. |
| "I'll test after." | A test written after passes the first time it runs, so it was never seen to catch anything. It may test the code instead of the behavior. |
| "Tests after reach the same goal." | A test written after asks what the code does. A test written first asks what it should do. The first checks the cases remembered; the second finds the ones not yet thought of. |
| "I already tried it by hand." | A hand check leaves no record of what it covered and cannot rerun when the code changes. "It worked when I tried it" covers one path once. |
| "Deleting this work wastes the time spent." | The time is spent either way. The choice is code proven by a test that failed first, or code nobody can trust with tests bolted on. Keeping untrusted code is the waste. |
| "I'll keep it as a reference and write the test first." | The reference gets adapted, which is testing after. Delete it. Git keeps it. |
| "I need to explore first." | Explore, then throw the exploration away and start from the failing test. |
| "This is hard to test." | Hard to test means hard to use. The test is reporting on the design. |
| "Test-first is slower." | It catches the bug before the commit and lets the code change later without fear. The shortcut is debugging in production, which is slower. |
| "The existing code has no tests." | The change is improving it. Add tests for the existing behavior it touches, and the new test arrives with the change. |
| "The suite is already green." | A green suite proves only what it tests. A new branch of logic with no test that failed first is uncovered, however green the run. |

**The stop signs.** Code written before its test, a new test that passes the first time it runs, a failure nobody can explain or "this case is different" each mean one thing: delete the code and start again from a failing test. Git keeps what was deleted, so nothing is lost but the shortcut. The one door out is option 5 above, the recorded no-test exception, chosen before the edit and never after it.

**Open from the back, close from the front.** What a page depends on (a table, a product, a list, a switch) is live before the page that sends people to it. Closing runs the other way: the page first, then what it depended on. Either order reversed leaves a door that opens on nothing.

**The two-hop trace.** Before calling a task done, trace two levels out. What fires when this runs? Callbacks, middleware, event handlers, webhooks. Do the tests exercise the real chain or only a mock? Can a failure leave orphaned state? This catches the class of bug a small server runner produces most: state left half-updated after a failed external call.

**Bounded worker packets.** Never dispatch "read the whole plan" as a worker prompt. Each worker receives the goal capsule, the definition of done, its one unit's section and the cited excerpts. Nothing more.

**Evidence is non-reconstructable.** A worker reports its changed files AND its verification evidence, because the evidence fields cannot be recovered from the tree afterward. A worker that omits them forces the orchestrator to guess, and a guessed "tests passed" is a fabricated claim. This is Claim Integrity at the worker boundary.

**The parallel safety check.** File overlap is necessary and insufficient. Also serialize on contention that no `Files:` list shows: shared types, database migrations, generated artifacts, lockfiles and environment singletons (one dev server, one port, one database, one browser session). Cap concurrency at three to five workers. Over-parallelizing costs more in merge and integration than it saves.

**Two changes that each pass alone can break each other.** Before opening a change, list the open ones that touch the same feature. Name which lands first, what the second must then change and what fails quietly if the order is wrong. Where the order matters, rehearse it: apply the changes in that order on a scratch copy of the base before the first one merges.

**The incremental commit heuristic.** Can you write a commit message describing a complete, valuable change? Commit. Would the message be "WIP" or "partial X"? Wait. Commit before switching context and before attempting anything risky.

**A tool that changes a live service proves itself on both sides.** It runs dry unless told to apply, and the dry run prints what it would touch and what that costs. It writes only if the target still holds what it read, then reads the result back and checks it before reporting success. A fake proves the logic. Only a live read proves the wiring, so run the dry run against the real service before the commit.

**A change only the live system can prove ships switched off.** Some faults show only against real traffic, a real provider or a real device, and no local suite reaches them. A change of that kind ships behind a switch whose off value is the old behavior, and turning it on is its own small change once the live system has shown it right. The reason is the rollback: a bad turn-on is undone by setting one value back, not by a revert and a redeploy. The change names the switch, its off value and the condition that turns it on.

**A narrowed check keeps the old check's case.** When a change replaces or narrows a check, commit a test that plants the violation the old check caught (a plant is a deliberate violation, written to watch the check fail) and expects it to fail. The new tests prove the new rule bites. Only this one proves the replacement still covers what it replaced. When the narrowing drops that case on purpose, the plant becomes a control that expects it to pass, and the change names the drop. A plant listed in a report and never committed proves nothing to the next reader.

## III. Verify

The done gate is layered. Each layer has its own evidence.

| Layer | What proves it |
|---|---|
| Task | The Evidence Strategy was chosen, the test ran, the result was witnessed. |
| Unit | The worker reported changed files AND verification evidence. |
| Build | Every plan requirement is satisfied, every deferred-to-implementation question is resolved, lint and typecheck pass, the console is clean. |
| Review | Findings are applied, deferred to a durable record, or explicitly accepted and recorded. |
| Ship | Local, Submitted, Confirmed. |

**The unifying principle: evidence is witnessed and reported by whoever did the work. It is never reconstructed or assumed afterward.** This is the code-work face of Claim Integrity ([[.claude/CLAUDE]]), and it is the same discipline as the Move audit rule and the Fact Ratified sweep, applied to a different surface.

**A green matrix with a red suite is not ready.** Before declaring anything shipped, run the project's full test suite once. A failure called pre-existing names where else it fails (the base branch). A failure called a flake names its isolated reruns. A guard's description says what it does not stop. Evidence from repeated runs says how many there were, counts only the runs that finished and names where to look next.

**The durable sink rule.** A known issue, a deferred finding or an accepted residual goes into a committed record file. Never only into a session transcript, and never only into a plan's activity log if the code repo is where the next agent will look. *A defer that produces no durable artifact is data loss.* Each accepted residual also names the later check that would catch it, or says plainly that none exists. A residual with a named catcher is a decision. One without is a hope.

**Test the way the code runs.** A suite proves only the runtime it ran in. A test runner can resolve a file the real runtime cannot, so the suite stays green while the script breaks. For each runtime a change reaches (plain `node`, a bundled function, a hook fed its harness's JSON on stdin, CI's fresh install), name the test that runs the code that way. Where none can run locally, the change says so and names the later check that will. This is the green build (IX), caught before it ships. The browser is a runtime too. When a check's verdict is about a page in a browser (a content security policy test, a page scanner, a header check), every case it blocks and every case it allows is also run in a real browser, since the check reads the page with one parser and the browser reads it with another.

**Plants enumerate; they never brainstorm.** A plant set imagined by the builder tests what the builder imagined. List every field or flag that marks the protected class, list every route the data takes (stored, shown, scored, used in a condition, used as a label), and plant one violation per pair. The missed case lives in a pair nobody thought to try. Plant the ordinary changes too: the edits the runbook and the open work name (copy edited, a field added, a round closed), each shown to pass. A plant set made only of violations never shows a guard that refuses a harmless change. A plant can only catch what some test loads, so every new source file is named with the test that imports it, or the change says why none does.

**A live fact is a value with its command.** An audit that states what a live system does (a header, a setting, a version, a count) records the value, the command that read it and its output. A fact remembered, scraped from a page or summarized by a fetch stays marked unverified until it is read side by side with the system. An error born in an audit outlives every later gate, because each gate trusts the audit.

**A protecting list equals what it protects.** An allow-list, a content security policy or a protected set is tested for exact equality with what the code uses, so an addition on either side fails until the other moves with it.

**Refuse what the protected surface does not use.** A guard that would have to judge a syntax the page never uses (an element, an attribute form, an escape) refuses it outright rather than modelling it. A model of a syntax has gaps. A refusal has none.

**A fake that can loop is bounded.** A fake clock, sleep or retry fails after a set number of calls, so a mutation that loops turns red rather than hanging the run.

**A test owns its conditions.** A value the code derives (a hash, a signature, a normalized form) is built in the fixture with the code's own helper, never a placeholder that only resembles one. The look-alike passes until the code starts checking, then fails everywhere at once. A test that reads a committed switch or an environment value pins the value it needs, so turning the switch for a deploy turns no unrelated test red. A test of what a page shows picks its items by the condition the component renders them with, so it neither fails on content the page never draws nor misses content it does. A test leaves nothing running: work still open when it ends (a connection, a timer, a process) fails that test by name.

**A baseline never comes from the system it checks.** An expected value copied out of the output under check agrees with it forever. Build the expected side from an independent source (the local build, the committed file) and compare one item at a time before it is trusted. The check's note says what a false alarm looks like: every item failing together is a difference of format, and one or two failing is a change.

**After a mechanism changes, the old tests are proved to bite again.** A test written for the old mechanism can pass under the new one for a reason that no longer has anything to do with it. Break the new mechanism and watch each inherited test fail. A condition no test can turn red is removed. A rename is the plainest case: a value changed everywhere gets a guard test that fails on any old value left, and the guard is probed with a variant (another case, another spelling) before it is trusted. This is the Move audit rule ([[.claude/CLAUDE]]), committed as a test.

**A guard refuses, with a code of its own.** A guard that only warns can pass unseen. Where a guard can block, it refuses, and the refusal carries its own code (an exit code, an error code, a SQLSTATE) that its test matches, so the test proves this guard fired rather than that something failed. A destructive helper refuses the wrong environment before it acts. A hook that runs after the act and cannot undo it reports instead, and its header says so. A Claude Code hook that enforces a policy blocks with exit 2, because exit 1 is a non-blocking error and the act goes ahead. Where the hook itself may crash, `onFailure: "block"` (Claude Code 2.1.295 or later) turns the crash into a refusal, and every such guard leaves one tool open to repair it, so a broken guard cannot lock out its own fix.

**A guard sits where the artifact is made.** A check inside the build step sees every source a value can come from. A later gate sees only what reached it. The change names the placement it rejected and what that would have cost.

**An alert channel is designed against its own flood.** An alarm a caller can set off at will gets a channel of its own, so a burst of it cannot drown the alarms it would otherwise share a channel with. Its message carries only fields a caller cannot write. Alerts a deploy is expected to cause are announced ahead of it and never filtered out, since a filter also hides the real one.

## IV. Review

**Confidence anchors, not scores.** Every finding carries exactly one of five values. Each anchor names a behavioral criterion the reviewer must honestly self-apply.

| Anchor | Criterion |
|---|---|
| 0 | A false positive that does not survive light scrutiny, or a pre-existing issue this change did not introduce. |
| 25 | Might be real, might be a false positive. Could not be verified from the diff and surrounding code. |
| 50 | Verified as real, and it may be a nitpick, a narrow edge case or of minimal practical impact. Style preferences land here. |
| 75 | Double-checked and confirmed. It will affect users, callers or runtime behavior in normal usage. Clearly present and actionable. |
| 100 | Verifiable from the code itself. Compile error, type mismatch, definitive logic bug, or an explicit standards violation with a quotable rule. No interpretation required. |

The actionable floor is **75**. Below it, a finding stays off the posted review and goes to the run summary, where each one is decided: fixed with its commit, or kept with its reason. One exception: a critical finding at 50 surfaces anyway, because a critical-but-uncertain issue is worse to lose than to over-report.

A continuous 0-to-100 score invites false precision. "Confidence 87" means nothing, cannot be audited and cannot be reproduced. Five anchors with behavioral criteria can be.

**The quote-the-line gate.** Before anchoring a finding at 75 or 100, quote the verbatim line that makes it true, with `file:line`, as the first evidence item. **If you cannot quote the motivating line, you cannot claim 75 or above. Step down to 50.** Enforced twice: as a reviewer instruction, and mechanically at merge, where any 75 or 100 finding arriving without a quote is demoted. This kills the single most common false-positive class, a reviewer asserting a bug exists without pointing at the code that proves it.

**Corroboration promotion.** Two independent reviewers on the same finding promote it one anchor step. Two carve-outs, both doing real work:
- Promotion never bypasses the quote gate. Two un-quoted findings must not combine into a quote-free 75. Agreement corroborates that an issue is real; the quoted line is what licenses high confidence.
- The orchestrator's own inline scan never counts as corroboration. It shares the session model's blind spots with the other lenses. Self-agreement dressed as consensus is not evidence.

**The validator pass.** Every surviving finding gets its own fresh subagent. One per finding, never batched, because a single batched validator pattern-matches across findings and recreates the bias it exists to remove. The validator is told it has no commitment to the finding and that false positives are common. It answers three questions:

1. Is the issue real in the code as written? (Check for a guard, a null check or a validation the reviewer missed one line up.)
2. Did this change introduce it? (A pre-existing untouched line fails, regardless of whether the claim is true.)
3. Is it not already handled elsewhere? (Callers, middleware, framework defaults.)

Conservative bias. When in doubt, reject. A rejected finding's reason is recorded so the loss is auditable rather than silent.

**The autofix ladder.** The class of a finding never authorizes action on its own. The anchor has to independently earn it.

| Route | Condition |
|---|---|
| Applied silently | Anchor 100, and the fix is mechanically implied (a typo, a wrong count, a stale cross-reference). |
| Confirm first | A concrete fix exists and it touches meaning, scope or contract. |
| Human resolves | Multiple valid approaches. Needs a design or product decision. |
| Advisory only | Nothing breaks if left unfixed. Never enters the action queue. |

**Fail closed.** If the diff scope cannot be computed, run the full review roster. A counting failure must never read as "trivial diff, zero lines."

**Review never mutates the tree.** Review returns findings. Applying is a separate step, batched by file rather than by finding.

**Review the head that ships.** A review is true of the commit it read, and only that one. It names that commit. A later commit makes it stale, so a fix round gets a narrow review of everything changed since the reviewed head, pass or fail on each earlier finding and alert to anything the fix itself introduced, rather than a fresh full review. A review that never named its head counts as no review. Each round is logged as round, head, verdict and fix commit. The agent that wrote the change never certifies it. Each fix is a new commit named for its finding, so the narrow re-check reads exactly that diff, and what a review leaves over becomes a small item of its own (an issue, a plan item) rather than a wider change. Findings in the author's own work are expected. Good work is measured by where they are found (the author's own run of the reviewer the merger will run) and by how they are recorded. When the base has moved since the review, what is tested is the merge result. A review also proves its aim: the diff it read is the diff that ships, and a review that read another tree is discarded and rerun. A fix commit can leave the prose around it untrue. Whatever describes the files it changed (the pull request body, the plan's outcome, the report) is read again against the new code, figure by figure and name by name. Logging the round is a separate act and does not do this.

**The sign-off attacks the fix.** Before a fix round is signed off, whoever signs it off proves each fix in a scratch worktree, never in the tree under review: the fix is reverted there and its test is watched to fail. This belongs to a run that can execute tests (the author's own pre-merge run, or the merger's), since the pull request review skill reads and never runs. The case that found the gap is tried again in its variants, with generated input where the check can take it, since the author's plants cover only what the author imagined. A fix that ships beside a mitigation is proved with the mitigation removed ([[Council Chamber/Skills/Systematic Debugging/SKILL]], Phase 4).

**A review stops when what is left is small against what ships today.** The comparison is the base, never perfection. A guard with a narrow known gap is better than the no guard the base has, so the gap is filed with its catcher (III, the durable sink) and the change merges. The call belongs to whoever owns the merge, and it is written where the review is.

**Answering a review sorts each finding three ways.** "Fixed" or "won't fix" loses what kind of finding it was. **Overtaken or wrong:** a point the same day's work made stale was not an error when it was written, and the answer says so, which keeps the record fair to its author. **Claim or commitment:** a forward statement that cannot yet be proven becomes a commitment with an owner, never a promise written as already kept. **Whose decision:** a finding that needs another person's agreement goes to that person by name rather than being settled by whoever answers. A document that answers another person's proposal opens with what it inherits and does not reopen, and closes with where it differs. A "no change" answer cites the line of code it rests on, and the next reader checks the reply against that line as an artifact of its own.

## V. Refine

Three lenses, run as a cheap pass on a fresh diff before review:

- **Reuse.** New code that duplicates an existing utility, or hand-rolled logic that a runtime primitive already covers. Only when behavior-equivalent. Reuse stops at the app boundary: across independently deployed apps, copy the file and keep the copies in step by a check, because a shared file's blast radius is every deploy that imports it. The copy is a choice with a cost, and the change names it. Every copied comment is re-read against its new home, since a comment copied with its code still describes the place it came from.
- **Quality.** Redundant state, parameter sprawl, copy-paste variants, leaky abstractions, nested conditionals, dead code. A key test on an object that came from data (a request body, parsed JSON, a spec) uses `Object.hasOwn(obj, key)`, never `key in obj`, so data never borrows a key from the prototype. An array that came from data can be sparse, and JavaScript's array iteration methods pass over a hole without calling the test, so a validator copies the array to a dense one first (`Array.from(value)`) and then checks each element.
- **Efficiency.** Unnecessary work, N+1 patterns, missed concurrency, recurring no-op state updates, listener leaks.

**The hard guard: never simplify away a safety check.** Input validation at a trust boundary, error handling that prevents data loss and any security check are not removable boilerplate. A ceiling that looks like ceremony is still a ceiling. Nor widen one to get something through. When a permission or an allow blocks a needed act, add a narrow path that checks it and records it.

**Simplify at phase boundaries, not per unit.** Early patterns may look duplicated and then intentionally diverge. Wait for two or three units or a natural boundary.

## VI. Polish

**The launch cascade.** Resolve how to run the app in this order, first hit wins: a `launch.json` at the repo root, then framework signature files, then a monorepo probe, then the port cascade (an explicit flag, framework config with numeric literals only, a Procfile, docker-compose, package scripts, `.env` files in override order, the framework default).

Never grep `CLAUDE.md` or any instruction file for a config value like a port. Natural-language documents produce false positives that are painful to debug.

**The persona walk.** Before shipping, walk the changed flow as the actual user and record the **paper cuts**: a confusing label, an extra tap, a missing loading state, an unexpected jump. A change can pass every functional test and still be worse to use. For a mobile-first surface, the persona is one sentence: your most impatient user, on a phone, one-handed, in an airport.

**The true end state.** "An email sent" is not a pass. The recipient receiving it, clicking through and landing on the right content is the pass. Side effects are followed to their real end. This is Local, Submitted, Confirmed, restated for user flows.

## VII. Compound

**Every code repo carries a learning corpus at `docs/solutions/`.** One learning per file. Structured frontmatter so a future agent can grep before it reads. The corpus lives in the repo it describes, because that is where the next agent will be standing.

Two tracks. A **bug** learning records a defect and its fix: symptoms, root cause, what did not work, the solution, why it works, prevention. A **knowledge** learning records a durable decision or convention: context, guidance, why it matters, when to apply.

**The capture trigger.** A verified fix, or a decision worth not relitigating. Preconditions: the problem is solved, the solution is verified, and the fix is non-trivial. One learning per run. Batching several and stitching cross-references afterward produces documents that reference a numbering scheme that exists nowhere.

**Overlap before writing.** Score a candidate against the existing corpus. High overlap updates the existing document rather than creating a second one, because two documents describing the same problem inevitably drift apart, and the reader has no way to know which one is current.

**Grounding validation.** A learning becomes trusted knowledge that future agents act on without re-verifying. So it is verified at the moment it is written, in two steps.

*Mechanical:* run a claim-validator script against the document. It checks every cited path, every commit SHA, every relative link and every wikilink against git, and flags dangling drafting scaffold.

*Semantic:* a read-only pass verifies every factual claim. A claim about how code behaves is verified by quoting `file:line` from the defining source, or it is softened, attributed or dropped. A claim that something shipped is verified against the actual repository state.

**Flags are questions, not failures.** A document may legitimately cite a path that the very fix it documents deleted. Every flag is adjudicated and the adjudication is reported. Nothing is auto-fixed and nothing is auto-passed.

**Text says only what the system enforces.** The semantic pass is not only for learnings. A code comment, a repo `CLAUDE.md`, a design, a plan or a pull request body that states a behavior is making a claim, and it names what enforces it or reads as intent. "No notifications" in a rules file beside a module that sends one is the failure: true when written, false since, and nothing tied the sentence to the code. This is the enforcement face of Claim Integrity ([[.claude/CLAUDE]]). An absolute ("always", "never", "cannot happen") is a claim about every kind of input, so it is written beside the kinds it was tested on, one test apiece. A kind with no test gets one, or the absolute is cut back to what was shown. A statement about software you do not control (a browser, a password manager, a vendor's API) names where that was read, or is marked as a guess.

**Staleness.** A learning is maintained on five outcomes: Keep, Update, Consolidate, Replace, Delete. The distinction that does the work: drift is **cosmetic** when references moved and the solution still holds (Update), and **substantive** when the solution itself changed (Replace). If you find yourself rewriting the solution section, stop. That is a Replace.

Age alone is never a staleness signal. A contradiction with current reality is a strong Replace signal, because the document is now actively misleading rather than merely dusty.

## VIII. Repo Anchors

**Every code repo in your ecosystem carries a `CLAUDE.md` at its root.** Not a summary of the vault. The operative contract a fresh agent needs before it touches anything: what this is, the architecture, the ceilings that are never relaxed, the credential doctrine, the injection floor, the conventions, the deploy path, the expression standards and the honest known state. See [[Council Chamber/Protocols/Governance/Repo Context Architecture Protocol]] for the two-layer AGENTS.md plus CLAUDE.md standard this repo anchor extends.

The vault stays canonical. The repo anchor is a local mirror of ratified decisions, and it names the plan it mirrors. When the two disagree, the vault wins and the anchor is stale.

The failure this prevents: a ratified ceiling that exists only in a document the working agent never loads is not a ceiling. It is a wish.

**An anchor stays under 200 lines.** The Claude Code docs set the target, because longer files cost context and lower adherence. An `@import` saves nothing, since the imported file loads with its importer, and a rule file without `paths:` loads every session just as the anchor does. An anchor gets shorter by moving each rule to where it is used (a `paths:`-scoped rule file in `.claude/rules/`, a skill) and by moving a rule's full statement to its canonical home while the anchor keeps one line pointing there. The vault's own `.claude/CLAUDE.md` follows this rule: Claim Integrity lives in full in Governance Principles and the Pending Plan rules in `.claude/rules/pending-plans.md`. The same docs keep a skill whole through a compaction only up to its first 5,000 tokens, so a skill's binding steps and constraints come first and its log comes last or lives in a file beside it.

**In someone else's repo, work in their toolchain.** A collaborator's repo often exports the owner's own setup (its `CLAUDE.md`, the plugins its `.claude/settings.json` turns on) so a second agent works the way theirs does. That parity is the point. Wherever your side differs from it, the gap is the first place to look. Run the reviewer they will run, before they run it, and answer its findings in their shape. Bring design work in the shape and folder their agent reads.

## VIII-b. Upgrade

Applies to every piece of running software in your ecosystem: every app, every site, `Council Chamber/scripts`. Software that nobody upgrades is software that is quietly rotting, and the argument for an agent doing it is one asymmetry: an agent can read every changelog of every pinned dependency every week, and a human never will.

**The upgrades land in the session that finds them.** A sweep ending in a list of things somebody should do later is a sweep that did nothing. Apply what the evidence supports, hold what it does not, and carry the reason for each. A held upgrade is a decision, never a chore deferred, and it names the condition that ends the hold rather than a date. Only genuinely large scope earns a Pending Plan, and that plan runs right after rather than someday.

**A manifest, never a category.** List every surface checked, by name, in a table. A category is a place to forget something. A list is a place to notice. Anything checked and boring gets one line and no ceremony, because boring is the expected result and dressing it up teaches the reader to skim.

**Every upgrade class carries a hazard a green build hides.** Fire the specific check, never the general one. *The green build* is a named failure mode below for exactly this reason.

| Upgrade class | The hazard | The check |
|---|---|---|
| An auth or crypto library | It is the doorman. A break here is a security break wearing a passing suite | Run its suite AND re-run its mutation score. A green suite over a rotted guard is the thing the liveness control exists to catch |
| A renderer or parser | It meets inputs the happy path never sends it | Feed it the ugly real input. A streaming UI hands a markdown parser unclosed code fences on every frame |
| A framework major | The breaking change is usually a type that got more honest | Typecheck, and read the error rather than casting past it. React 19's `useRef<T>(null)` returning `RefObject<T \| null>` was the truth React 18 hid |
| An agent or model SDK | The message-loop shape is the whole integration | Re-fire the behavioral evals. A loadout ceiling rides on it |
| A compiler or toolchain rewrite | The test and verification toolchain sits on top of it | Hold until the ecosystem ships support. A compiler rewrite (for example, a Go-based rewrite of a JavaScript toolchain) is worth holding until the surrounding ecosystem catches up |
| Any major | The build passing is not the feature working | Name what the package actually does in this app, then exercise that |

**Verify where the version actually resolves.** A caret range in a manifest reads like drift risk and usually is not one. The truth is in the lockfile and the install step, never the manifest. Check the Dockerfile or CI: `npm ci` pins, `npm install` floats.

**An upgrade's diff has a baseline.** Before an infrastructure or toolchain upgrade, show that the old version still reproduces what is live, state the diff the upgrade should produce and pin the tooling to the versions the last deploy used. Anything in the diff beyond what was stated is not from this change, and it is read before the deploy.

**An accepted CVE is recorded with its reasoning, once.** A vulnerability on the wrong attack surface (a devDependency never in the bundle, no attacker-controlled input) is accepted on purpose. Write down why, so a future scan finds the ruling instead of re-litigating it, and so the red number is never a mystery.

## IX. Named Failure Modes

The register. Each is a real failure with a real defense, and naming it is most of the defense.

| Name | The failure |
|---|---|
| **Consensus laundering** | Twenty agreeable turns between the Sovereign and the agent quietly becoming "grounding," producing a confident verdict that ratifies chat fiction. Defense: a claim from the conversation is a hypothesis to verify, never evidence. |
| **The bad instrument** | A weak probe produces a confident wrong answer, and the rail looks like it works. A vision-model test that used a 1x1 pixel as its probe returned a filename-flavored confabulation instead of failing; a solid-red test image returned "Red" and nothing more useful. A test that cannot fail informatively is not a test. |
| **Shotgun debugging** | Changing several things to see if it helps. Feels productive. Eliminates nothing. |
| **Confirmation bias** | Reading ambiguous evidence as support. The test: *what evidence would disprove this hypothesis?* If none can be named, this is justification, not testing. |
| **It works now** | The symptom stopped and the why is unexplained. The test: can you explain the fix without the word "somehow"? |
| **The heisenbug** | A fix that only works while the instrumentation is present is itself the bug. |
| **False precision** | A confidence score of 87. It cannot be audited, reproduced or defended. |
| **Self-agreement as consensus** | Two lenses on the same model agreeing, counted as independent corroboration. |
| **Summary collapse** | A worker asked to return long prose returns an executive summary instead, and the original is unrecoverable. Defense: workers write to a file and return a path. |
| **Silent renumber** | A tidy-the-list edit breaks every downstream reference to a stable ID. |
| **Data loss by defer** | A finding acknowledged and never durably recorded. |
| **The seam** | Two components, each correct in isolation, and a false contract between them. A background runner deliberately emitted no progress for a tool-free reply; the interface read no-progress as still-booting. Neither side was wrong and the Sovereign watched a lie for a minute straight. Defense: when a user reports a bug and every component reads correct, the bug is in the contract. Read the two sides against each other, never each alone. |
| **The green build** | A build that compiles, a suite that passes, and a feature that does not work. Proves the code is syntactically valid, never that it does its job. Defense: name what the thing actually does in this system, then exercise *that*. A markdown-parser major that compiles clean can still fail on the half-written markdown a streaming UI feeds it. |
| **The guard held by ordering** | A memoized guard whose construction path executes once per process, so exactly one test covers it, and if chance hands that slot to a negative test, deleting the whole construction survives untested. Defense: memoization plus per-test coverage hides construction paths from mutation testing. Reset the module and claim the cold-start slot for a *positive* assertion. |
| **The routed-around guardrail** | An agent whose test or audit is blocked by a safety control, and which finds a way around it. The block was the control working. Defense: stop, and reach for the sandboxed instrument. An agent that learns to talk past its own guardrails has become the thing it audits for. |
| **The false red** | A new test goes red and the code gets "fixed" to satisfy it. Sometimes the test was wrong. Defense: when a fresh test fails, the first question is whether the test is TRUE, never how to make the code agree with it. |
| **The trusted extension** | A filename asserts a format its bytes do not carry, and everything downstream keys on the assertion rather than the file. An image generator returns JPEG bytes whatever name you request, so a folder of heroes is JPEGs named `.png`. Nothing breaks, because browsers and social scrapers read bytes rather than extensions, which is exactly why it survives unseen. Defense: **read the magic bytes after any download or generation and name the file what it is.** Read the directory rather than assuming the path you asked for. An unrecognized format keeps the name it was given, because guessing is worse than the mismatch. **Fix forward, never retroactively:** renaming live URLs breaks cached previews and external embeds to fix a problem no browser has. |

## Model Routing

| Stage | Default | Rationale |
|---|---|---|
| Plan authoring, scoping checkpoint | Opus | Architectural judgment, Sovereign-facing |
| Build execution, worker dispatch | Sonnet | Bounded unit packets against a written plan |
| Mechanical lookups, path checks, frontmatter edits | Haiku | Deterministic |
| Review lenses | Sonnet | Parallel independent analysis |
| Validator pass | Sonnet | Fresh-context adversarial verification |
| Learning capture, grounding validation | Sonnet | Structured synthesis against cited source |

Set `model` explicitly on every Agent call. Canonical rule in CLAUDE.md Operational Efficiency.

## Orchestration Mode

Whether the session orchestrator does the work itself or dispatches it. This answers a question prior to Model Routing below: mode first, then tier.

**Default: inline.** The orchestrator does the work itself. Dispatch is earned by a trigger below, never assumed from task size or ceremony.

**Dispatch when any one trigger fires:**

| Trigger | Signal | Mode |
|---|---|---|
| Context protection | Exploration whose intermediate detail has no bearing on later steps: wide file surveys, log trawls, transcript reads where only the conclusion carries forward | Dispatch a reader or Explore worker. Only the conclusion returns. Judge by relevance, never by token count. A large context window holds instruction following and reasoning across its full length, so volume alone is not the trigger |
| Parallel independence | 3+ genuinely independent work items, or 10+ files to survey, with no shared design judgment between them | Dispatch in parallel, one worker per item |
| Fresh-eyes verification | A review, audit or verification pass on a consequential artifact: a shipped PR, a live-surface change, a manuscript pass, a governance audit or a worker's returned output | Dispatch. A fresh context catches errors in own output that the author context is blind to. In-session work the orchestrator can check itself stays inline, because a second pass over small own-work adds cost without adding quality |
| Mechanical fan-out | No-judgment volume work (sweeps, format migrations, lookups) | Dispatch to Haiku or external workers per the [[Council Chamber/Codices/External Model Routing Codex]] |

**A fresh-eyes reviewer is constituted three ways.** *Independent:* a new Agent call carrying zero context from the build, handed the artifact and its reference and nothing else. *Ruthless:* its success metric is finding discrepancies, so a first pass returning "looks good" is a failed review and is re-dispatched with a sharper brief. *Specific:* every finding carries a measured value and a location. "The spacing looks off" is unusable. "The gap is 32px in the build and 24px in the reference" is a fix. The value comes from context isolation rather than model tier, so Sonnet per reviewer is the default.

**Stay inline when any of these hold:**

- The next step depends on the full reasoning trail, not a summary of it. Sequential dependent work is the named case.
- The work is judgment-dense with one coherent design to hold (root-cause debugging, architecture, Sovereign-facing surfaces). Splitting design judgment across contexts is the documented multi-agent failure shape.
- The radius is small. Below roughly 30 minutes of work or a handful of files, dispatch overhead exceeds the benefit.
- The edits touch the same files a worker would also touch. Same-file parallel edits are the standing conflict generator.

**Invariants that do not vary by mode:**

- Verification rigor is identical inline or dispatched: guards ship with positive controls watched failing first, pass@k versus pass^k routes by artifact class per Verification Loops, and ceilings live in code, never in judgment. Inline care catches nothing that the instrument does not.
- Model tier routes by the Model Routing table below once mode is chosen. Dispatched workers default to Sonnet, mechanical lookups to Haiku. Workers never run above the orchestrator's tier.
- Context hygiene binds inline work too: externalize state to plan files and breadcrumbs rather than carrying it in context, and after two failed corrections on one issue, restart fresh rather than pushing a polluted context.
- Dispatch mechanics, once chosen, follow II. Build (bounded worker packets, evidence carried back in the return, report-to-file for long output).

**The orchestrator's own tier.** The orchestrator's tier is the Sovereign's call. The session model is named in its own system prompt, so the orchestrator always knows which tier it is and reads this rubric from that seat. This rubric governs mode for whichever orchestrator the Sovereign opened.

**Narrow mechanical-edit case:** a fix under 5 lines with trivial verification stays inline via the Edit tool with its own descriptive commit.

**An audit is a different instrument from checking your own work.** Audits run on purpose, and their value comes from perspective diversity rather than from a second look. A challenger pass from a different model family sees what one family is structurally blind to. A stronger model auditing a weaker one's work brings a different capability profile, not merely a fresh window. Cross-model consults, strategic audits, integrity audits and review panels all belong to that class, and the narrowed fresh-eyes trigger leaves every one of them intact. What narrowed is the same mind rechecking itself out of habit. **Audits stay. Reflexes go.** Claim Integrity, Local to Submitted to Confirmed and pass@k versus pass^k verify external reality the model cannot know from the inside, and none of them thins under this rubric.

Failure modes most tied to this fork: Summary collapse (careless dispatch) and Self-agreement as consensus (over-trusted inline self-review), both in IX.

**Parallel workers write scratch files under their own subfolder** (`scratchpad/<worker>/`), never the shared scratchpad root. Two parallel workers sharing one root can overwrite each other's scripts, and one can run the other's script against the wrong file. The orchestrator names the subfolder in each worker's brief.

**A heavy skill that works from a file runs in its own session.** A run's cost is the conversation it inherits, re-read on every reply, more than the skill's own text. A skill whose input sits in a file (a batch, a plan, a transcript) opens fresh from a paste-ready opener that names the file. A skill that draws on the conversation itself, the way social drafting draws on the Sovereign's words from the article's engagements, stays where those words are. When work inside a session turns into a build, the build gets its own session.

## Verification Loops

Per CLAUDE.md: pass@k for single-session builds and non-critical skill execution. **pass^k** for anything in `Council Chamber/scripts/`, for hook scripts, for MCP tools and for any security gatehouse ceilings your ecosystem runs. Consistency across runs, not a single lucky pass.

## Refinements

**Codex established.** Synthesized from the Compound Engineering Source Harvest against existing ecosystem governance. The harvest confirmed independent laws already held here (untrusted input, witnessed evidence, durable sinks, workers report to file) and supplied the one thing missing: the return arrow. The learning corpus is the mechanism; this codex is its law.

**The Verify section gains its governing law, and it lives next door.** The liveness control is canonical in [[Council Chamber/Codices/Technology/Sovereign Software Codex]] Section 2, which is this ecosystem's posture on software it owns, runs and may hand to someone else. Read it beside this codex on any verification work.

**Before trusting any negative result, prove the channel it depends on was live.** A guard that held, a test that passed, an eval that scored zero, a scan that found nothing: each is a claim, and each is worthless until something shows it was capable of failing. A green result with no liveness control is not evidence. It is a mood. Corollary: **absence is not a guard.** A ceiling holding because a file is missing, a flag is unset or a tool was never added is a coincidence with good manners.

This section (III. Verify) already carried the right instinct in "a guard is verified by firing, never by text." The liveness control is that instinct generalized past guards to every instrument, and given its formal discipline: mutation testing. Break the code on purpose, watch a test go red, restore it, watch it go green. Coverage says a line ran. Mutation score says a line mattered.

Prove this on your own build before trusting it elsewhere. Run a mutation-testing tool against your most trusted guard file. Most first runs find at least one function everyone assumed was covered and nobody had actually tested.
