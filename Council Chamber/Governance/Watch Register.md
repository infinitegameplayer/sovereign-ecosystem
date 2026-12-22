---
name: Watch Register
type: governance-instrument
status: active
created: 2026-07-10
owner: the Sovereign (or a delegated steward), read at the weekly End-of-Week review
source: Sovereign Ecosystem template seed
links: "[[Council Chamber/Skills/End-of-Week/SKILL]], [[Council Chamber/Governance/Governance Principles]]"
last_reviewed: 2026-07-10
---

# Watch Register

One home for every standing watch, tripwire and confirm-flag in the ecosystem. Watches tend to live scattered in prose: revisit when volume rises, tripwire on validation, confirm before Friday. Scattered that way, they evaporate the way any unowned note evaporates. This register holds them so the weekly review can read them in one pass instead of hunting for them across dashboards.

**What belongs here.** A standing point of future attention that lives in prose: a tripwire that fires on a condition, a confirm-flag recorded pending confirmation, a "revisit when X" note, a "hold for a second occurrence" pattern watch, a "read at next Y" recurring attention item.

**What does not.** A task with a due date. Those live in [[Capture]] and in the deadline scan. A standing sensing practice with no fireable condition (the North Star Drift Check) stays in its own ritual.

**How it is read.** At the weekly End-of-Week review. The review scans the register, checks each wake condition against the week and reconciles.

**How a watch leaves.** A watch leaves the register only three ways: it fires (the condition met, action taken or routed), it retires (no longer relevant), or it is handed an owner and a home that carries it (a plan, a skill step, a dashboard line). Nothing else removes a row. Log the departure in the Change Log below.

**A firing that asks for an edit spawns a task, never only a paragraph.** When a fired watch's action is an edit to a canonical document (a codex amendment, a charter line, a skill refinement), the fire produces a one-line implementation task with a named home: executed in the firing session, or a dated reminder row. A paragraph in a review note is recognition, not landing.

**The reader-rhythm rule.** Any new watch or confirm-flag names the recurring rhythm that reads it at creation time, or it does not count as an instrument. An unread watch is a wish with a table row.

**Every row carries a done-check, not only a wake condition.** A wake condition says when to look. A done-check says what to look at and what state means resolved. Write it into the Wake condition cell as a trailing clause: `done when: <observable state at a named source>`. Write it at capture time, while the capturing session still knows the source. Without it a row can be read every week forever and never leave.

**Verdicts are three-state.** A done-check returns `open`, `resolved` or `unverifiable`. A check whose source is unreachable returns unverifiable, never open and never resolved. Guessing either way is the failure: an unreachable source read as open nags forever, and read as resolved drops the item silently. An unverifiable row carries forward labeled with the date its check failed. After two consecutive unverifiable reads it goes to the Sovereign as a confirm-or-drop question. An automated reader (a scheduled job, an unattended agent) reads rows read-only and never counts toward those two reads. This is the carried-item face of Claim Integrity in `.claude/CLAUDE.md`.

**It witnesses. It never nags.** Invitation over force. A watch notices. It does not whip.

**The routing rule. One question, five answers.** At the moment an item is captured, ask what it is waiting on. A date, where nothing moves until the day arrives: the deadline scan. A condition in the world, a threshold or an event that may never come: this register. One seat's judgment, where the work is a read rather than a build: the surface named by your deferral contract (Capture Classify Route Protocol, Intake Routing Law rule 3). Scope and consent, where the work spans phases, files or sessions and needs a design before anyone executes: a Pending Plan. The Sovereign's own hand: [[Capture]]. When two answers fit, route to whichever gate opens first, because that is the real blocker, and name the later one inside the entry. Three consequences follow. A dated item does not live in this register. A condition-fired item does not live in the deadline scan. A watch handed a plan, a skill step or a recurring pass stops being a watch, because the home now carries it.

---

## Active Watches

*(Empty by design. Populate as watches surface in your own sessions. Group rows under headings that fit your own containers, for example Commerce and Delivery, Financial and Renewals, Build Gates, Pattern Watches, Open Questions.)*

| Watch | Owner | Wake condition | Source |
|---|---|---|---|

### Holds (bind every agent until their clear-condition is met)

A hold is a standing "not yet" on an action: don't send it, don't publish it, don't quote it outward. It binds every session, cloud routine and worker, not only the reader of the note where it was first written. It leaves the way any row leaves, and its done-check is its clear-condition. Without this table a hold lives in the note, build file or draft that set it, and the next session never sees it.

**Readers.** The weekly review reads the clear-conditions. A session or worker about to take a held action reads this table first. That second reading depends on the agent remembering to look, so keep the table short and put the held action in plain words in the first column.

| Hold | Binds | Clear-condition | Set by | Source |
|---|---|---|---|---|

---

## Change Log

- **2026-07-10.** Register created as an empty, lightly-seeded governance instrument. No watches carried over; the Sovereign seeds this register from their own live containers. Wired into the End-of-Week review, Step 0.
