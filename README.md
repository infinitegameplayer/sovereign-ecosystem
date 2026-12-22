# Sovereign Ecosystem

An Obsidian vault template for Claude Code (and Codex): a local-first personal operating system for thinking, planning, creating and evolving with an AI interface. Your files stay on your machine as plain markdown. Its skills, hooks and safety checks each ship with a test that proves they work.

**Fifteen-minute start:** open this folder in Claude Code and say "read BOOTSTRAP.md and run it." You need Obsidian, Claude Code, Node.js and Git ([What You Will Need](#what-you-will-need)).

It is built around one simple idea:
your files are yours, your structure is yours and your AI should work inside your world rather than pulling you into someone else's.

This is meant to become lived infrastructure, not admired architecture.
The point is not to design a perfect system and stare at it.
The point is to build a strong foundation and then do real things with it.

## What This Is

This is a template for:
- governance
- safety checks that come with tests that prove they work
- capture and routing
- planning
- session rhythm
- archival
- optional modules you can add later

It is not a rigid brand kit or a fixed belief system.
The Foundation is meant to be edited.
The Constitution is yours.
The codices are yours.
The governance layer is yours.

The best plan that never gets implemented is still just a plan.
This ecosystem is designed to be operationalized.
It should earn its refinement through real use.

## Sovereignty Direction

This ecosystem is built for progressive sovereignty.

- Obsidian is recommended because your files stay local and readable.
- Claude Code and Codex are the recommended starting tools right now because they are strong enough to build with today.
- The long horizon is more sovereign tooling: local models, personal hardware and platform-agnostic interfaces as they become more practical.

Build now.
Iterate toward the horizon.

Local-first does not mean friction-first.
Use the tools that help you get moving now, while keeping the deeper sovereignty horizon visible.

## What You Will Need

You need five things before you begin.

**Obsidian**: a free, local-first markdown app where this ecosystem lives. Download it at [obsidian.md](https://obsidian.md). Once installed, open the downloaded Sovereign Ecosystem folder as a vault using "Open folder as vault."

**Claude Code**: Anthropic's AI coding assistant that acts as your AI interface inside the vault. The easiest path for most people is the VS Code extension: download [VS Code](https://code.visualstudio.com) first, then install the Claude Code extension published by Anthropic. Claude Code also runs as the **Code** tab of the Claude desktop app at [claude.com/download](https://claude.com/download). It needs a paid Claude plan (Pro or higher) or Anthropic API credits. The [Quick Start Guide](Getting%20Started/Quick%20Start%20Guide.md) walks through both. Use version 2.1.295 or later: the guards are set to block a tool call when they cannot run, and older versions ignore that setting and let the call through.

**Node.js**: the runtime for this vault's scripts and the guard hooks that protect your files. Claude Code no longer installs it for you, so install the LTS version from [nodejs.org](https://nodejs.org) and confirm `node -v` prints a version. The guards refuse shell commands when they cannot reach Node, so a missing install shows up as a clear message rather than a silent gap.

**Git**: version control tool used by the update script (`se-update.mjs`) to compare your files with this repo and by the scripts folder if you use the backup automation. Most Mac and Linux users already have it. Windows users can download it at [git-scm.com](https://git-scm.com) or install [GitHub Desktop](https://desktop.github.com) for a GUI version.

**A GitHub account**: free at [github.com](https://github.com). Needed if you want to receive notifications when new ecosystem updates are published, or if you eventually want to publish your own version. Not required to complete the Foundation build.

Once these are in place, continue below.

## Fast Start

If you want a guided fifteen-minute setup, open your AI interface with this folder loaded and say "read BOOTSTRAP.md and run it." It interviews you, personalizes the vault and points you at your first session.

This is the quick on-ramp. The Getting Started sessions below stay the deep path, and the wizard hands you off to them when it finishes.

## Start Here

1. Read [Getting Started/Index.md](Getting%20Started/Index.md).
2. Complete [Getting Started/Session 0 - Prerequisites.md](Getting%20Started/Session%200%20-%20Prerequisites.md).
3. Name your ecosystem and AI interface early if you can.
4. Use [MODULES.md](MODULES.md) later, after the Foundation is stable enough to understand.

If you think you may want to use old AI history during setup, start that export process as early as possible.
Large exports from prior AI tools can take hours or longer to arrive.
If you start early, Session 0.5 can use the material when you get there instead of making you wait.

Expect this to take more than one sitting.
For some people this will be familiar.
For others it will be a first encounter with tools like Obsidian, AI coding interfaces, or local-first workflows.

That is fine.
Sleep on it.
Take a walk.
Take a break.
Do a somatic practice.
The build can take a few days and still be moving exactly as it should.

## Name It Early

The framework is called `Sovereign Ecosystem`.
That is the canonical architecture name.

Your version does not need to stay named that way in the user-facing layer.
You are encouraged to choose:
- an ecosystem name
- an AI interface name

Examples:
- `[Name] OS`
- `Kingdom`
- another name that actually feels like yours

If you do not know the name yet, keep the placecards for now.
You will hit a Foundation naming checkpoint before module selection.

## Foundation First

Do not install everything at once.

Start with the Foundation:
- governance
- core protocols
- core skills
- core templates
- activation and closeout surfaces

Then add modules only when they solve a real need.

Examples:
- add `Transcription` if you think by speaking
- add `Expression` if you are actively writing or publishing
- add `Weekly Review` after the basic system has enough lived data

Full boundary map: [MODULES.md](MODULES.md)

The Foundation-first rule is not there to slow you down.
It is there so the system becomes usable before it becomes elaborate.

Build the foundation.
Use it in real life.
Let reality teach you what wants refinement next.

## The Wider Library

This template is the on-ramp. The full library lives at [infinitegameos.io/skills](https://infinitegameos.io/skills): twenty-seven installable skills, seven curated bundles and two governing protocols, all released for practitioners to take and make their own. The Foundation gives you a working spine. The library is the open shelf you reach for when a specific capability earns its place in your build.

Two of those skills live in the library rather than here: [Plan Challenger](https://www.infinitegameos.io/skills/plan-challenger) and [Skill Creator](https://www.infinitegameos.io/skills/skill-creator). Reach for either when a build earns it. Everything else that makes sense for every build ships inside this Foundation, so you can go a long way without opening the library at all.

Many of those Foundation skills live in both homes at once. They ship here as part of the whole system and install as standalone plugins for practitioners who already run a system of their own. `Council Chamber/Skills/Skills Index.md` carries that list, and it carries a list rather than a count so that adding a skill leaves no second number to keep in step with it. One ecosystem, two doors, the same lineage running through both.

Any skill in the library also installs standalone through the Claude Code plugin marketplace.

```
/plugin marketplace add https://www.infinitegameos.io/marketplace.json
/plugin install <skill-name>@igos-library
```

## AI Naming Note

You will see `Jarvis` in some inherited Foundation behavior as the shipped baseline.
That does not mean you have to keep the name.

Early renaming is recommended.
Deep interaction-style customization is a later layer by default.

If you want to rename your AI interface, start here:
[Getting Started/rename-ai-interface.md](Getting%20Started/rename-ai-interface.md)

## Practical Rule

Use the Foundation as a working starting point.
Do not force a total rewrite before you have lived inside it.

If something feels obviously off, adjust it.
If not, let the system earn its refinements through real use.

This is also an opportunity for an upgrade in how you work.
Do not only recreate the habits you already have in cleaner folders.
Use the build to notice how your most alive, curious and authentic way of working actually wants to function.

## Staying Updated

The Sovereign Ecosystem is a living template. New modules, refinements and improvements are published over time.

**Running the update check:**
Use the Ecosystem Update Check Skill from inside your vault. Your AI will fetch the current update index, show you what is new and help you apply only what fits your build. Nothing is applied without your approval.

**If you installed before v3.26.0:** your copy of that skill fetched an address that never held the updates, and it halted on every run. Read `.github/CHANGELOG.md` from your version forward and apply v3.26.0 by hand (`.github/UPDATES/2026-11-25-v3.26.0-the-channel-opens.md`), or run `node "Council Chamber/scripts/se-update.mjs" --check`, which compares your framework files with this repo and always worked.

**Ambient reminder:**
Your CLAUDE.md is set to notice if you have not checked for updates in more than 30 days. Your AI will mention it lightly at the start of a session. No alarm. Just a signal.

**End-of-Week:**
If you run an End-of-Week review, the skill includes a check for overdue ecosystem updates before the review begins.

**GitHub notifications:**
To receive a notification when new updates are published, go to the Sovereign Ecosystem repository and click Watch. Select Releases only to get one notification per release rather than one per commit.
Repository: `github.com/infinitegameplayer/sovereign-ecosystem`

---

## Working with Lane

Built by Lane Belone.

If this sparked something and you want to bring this kind of thinking into your organization, or want a guided experience building it, workshops, retreats and advisory work are available at [sidequesthq.co](https://sidequesthq.co).

---

Released as a public template.
Licensed under MIT. See `LICENSE` for details.
