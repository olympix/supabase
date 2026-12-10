# Checked sets for the open PRs (final)

checked/<pr-id>.json: every invariant mined at the PR's base, in catalog.json's format plus three columns:
- reach: "reached" or "not reached"
- status: Held, Violated, Needs review, or Failing before (fails at base too)
- decided_by: Impact analysis (not reached), Test run, Static check, Differential run, "Not run: needs a running stack" (end to end tests), "Not run yet" (unit tests waiting for the runs at base and head)

Ids are main's M-xxxxx when the same invariant (kind, file, statement) is on main, otherwise B<pr>-xxxxx. Link B ids with the file's own url (blob at the PR base).

checked/reach.json, per PR id:
- reach: the object for data.json, shaped like #6's, plus review and failing_before and checked (path of the checked file)
- reached_ids: the mined ids the change reaches
- id_map (#6 only): base ids used today in pr.invariants -> main ids: M-03465 -> M-04387, M-07557 -> M-09309, M-07558 -> M-09310
- decided_by: counts by reach, status and decided_by

reach/: evidence for the reach (reach_upgrade<n>.json lists every reached invariant with its import path, the changed packages per workspace project, and the rule). reach/reach.json is #6's existing file.

Unit tests reached by #3, #4 and #5 are decided by the runs on olympix-witness/upgrade-runs (7a6120ab): Held when the test passes at base and head, Failing before when it fails at both (12 on #4 and #5: docs tests that need the local Supabase API, one dev-tools test). Permission checks are Held when the permission hook's own tests pass at base and head (their call sites are unchanged). Four ui-library tests on #5 sit outside that project's vitest include, so they are Needs review, not run. End to end tests stay Needs review: they need a running stack.

reach.runs (on #3, #4, #5): branch, sha, url of the run results, environment, passed and total per project at base and head. Link it from the Scope panel.

catalog.json: main's catalog again, with three form rule texts fixed (M-01241, M-01586, M-01587 were cut at an apostrophe or inner quote). Ids unchanged. Replace demo/dashboard/catalog.json with it.
