## What and why

The demo now shows Olympix on any code change, not only dependency upgrades, and makes the scale of the invariants visible. Everything is in `demo/dashboard/`.

**New example: fork PR #6, a code change**
- [olympix/supabase#6](https://github.com/olympix/supabase/pull/6) is Supabase's own #50569 (Sep 21), which added sign in with a recovery code at the second factor step. In Forgot password the new recovery code link drops `context`, so the user lands signed in without the new password form, and the reset is recorded as a sign in. Supabase fixed it 52 days later in #53305 ("reproduced in production").
- Blocked with 2 violated invariants. INV-01 (Forgot password ends on the new password form) is inferred from #37410 and 17 later changes; INV-02 (Forgot password is never recorded as a sign in) is stated in #49755. Both are found by Dafny (5 verified; the attempts give the counterexample `f == RecoveryCode`) and reproduced by witness tests run at base and head with Studio's own vitest setup.
- The PR page has a Code changed panel (files, stated intent) instead of Dependencies upgraded, an impact graph from the changed lines to the flows and invariants, and a Scope panel: checked against 9,415 invariants at the base, 10 reached by the change, 2 violated, 8 held, 9,405 held because not reached. Reached means the code an invariant rests on is changed or imports changed code (22 of 4,735 Studio modules).

**Invariants on main** (new page)
- 11,054 invariants mined from the fork's main (`e87b3d3`): 9,476 test cases, 887 redirect rules, 456 form rules, 235 permission checks. Each links to its line, with an owner from `CODEOWNERS` and a criticality.
- Sort, filter by source, area, category, owner and criticality, search, and preset questions answered from the data. Loaded from `catalog.json` (1.7 MB, 337 KB gzipped) only when the page opens.

**Questions** (new page)
- How Olympix was set up (connect, mine main, infer per PR, ask owners, enforce by area), where invariants come from with a confidence each, the open questions for owners ordered by blocking, then criticality and confidence, the 1,078 invariants without an owner, and enforcement per area (hard block, soft block, warn, ignore). Answers and settings are kept in the browser only.

**Overview and wording**
- The overview covers all changes with a switch for code changes and dependency upgrades: tiles, a weekly chart (merged, confirmed, blocked), a by-type panel, the invariants on main and per-project counts. The code change history is the fork's real merged PRs from Jun 1 to Nov 23 with simulated outcomes, as the upgrade history already was; the footnote says so.
- Pull requests, settings and invariant pages no longer assume an upgrade. Methods add Test run and Impact analysis.

## Contract changes

- [x] None

## Docs

- [x] No doc, table or diagram describes what changed

## How it was tested

- Built from the generator and checked every page in Chromium at 1440 px with no console errors: overview (all, code, upgrades), pull requests, PR #6 and each of its invariants, #3 and #4, invariants on main with filters and questions, Questions, Settings.
- PR #6's check ran on the fork and posted its comment; the run is listed on Check runs.
