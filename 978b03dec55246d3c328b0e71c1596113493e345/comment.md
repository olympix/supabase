<!-- olympix-check -->
<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state"><img alt="Olympix: Blocked · 1 violation" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-1.png"></a>&nbsp;<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 15.5.25 | 16.3.6 | major |
| `@next/mdx` | 15.3.1 | 16.3.6 | major |
| `@next/bundle-analyzer` | 15.3.1 | 16.3.6 | major |

### 1 invariant violated

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> INV-01 · Links keep working on pages opened before a deploy

`next` 16 rejects every header a Next 15 page sends when its top node carries the root layout flag.

```text
$ dafny verify --extract-counterexample inv01_attempt.dfy
inv01_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv01_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Str? && Option<seq<char>>.None == n.marker && Option<bool>.Some(false) == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<bool>.Some(false), n.seg, n.url) && 436 == |n.kids| && n.seg == Seg15C.S15Str(n.seg.s);
 
   |
10 | {
   | ^

inv01_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
  |
9 |   ensures Accept16(Strip15(n))
  |                   ^

router_state.dfy(115,24): Related location: this proposition could not be proved
    |
115 |     && (At(a, 4).Undef? || At(a, 4).j.JNum?)
    |                         ^^
```

**Found by** Dafny

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01"><img alt="Open INV-01 in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-INV-01.png"></a>


<details><summary><b>16 invariants · 1 violated, 15 held</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| INV-01 | [Links keep working on pages opened before a deploy](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| INV-02 | [Proxy runs on the same paths](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-02) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-03 | [Markdown when Accept prefers text/markdown](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-03) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-04 | [406 when no servable type is accepted](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-04) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-05 | [/&lt;page&gt;.md serves allowlisted markdown](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-05) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-06 | [First referrer cookie on external visits](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-06) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-07 | [Legacy redirects unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-07) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-08 | [Configured response headers unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-08) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-09 | [Zone rewrites unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-09) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-10 | [Key pages render the same content](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-10) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-11 | [Images on new pages load](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-11) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-12 | [.md without markdown gets the markdown 404](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-12) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-13 | [llms.txt lists the docs guides](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-13) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-14 | [Images keep loading on pages opened before a deploy](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-14) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-15 | [Image qualities 75, 80, 100 accepted](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-15) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-16 | [Remote images load](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-16) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

</details>

<details><summary>Verifier output</summary>

**INV-01 · Links keep working on pages opened before a deploy**

```text
$ dafny verify router_state.dfy

Dafny program verifier finished with 21 verified, 0 errors
```
```text
$ dafny verify --extract-counterexample inv01_attempt.dfy
inv01_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv01_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Dyn? && Option<seq<char>>.None == n.marker && Option<seq<char>>.None == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<seq<char>>.None, n.seg, n.url) && 7362 == |n.kids| && ['c', 'i'] == n.seg.t && n.seg == Seg15C.S15Dyn(n.seg.key, n.seg.name, ['c', 'i']);
 
   |
10 | {
   | ^

inv01_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
  |
9 |   ensures Accept16(Strip15(n))
  |                   ^

router_state.dfy(110,12): Related location: this proposition could not be proved
    |
110 |     && Seg16(At(a, 0))
    |             ^

router_state.dfy(88,72): Related location: this proposition could not be proved
   |
88 |                        && At(a, 2).Def? && At(a, 2).j.JStr? && DynType16(At(a, 2).j.s)
   |                                                                         ^

router_state.dfy(88,84): Related location: this proposition could not be proved
   |
88 |                        && At(a, 2).Def? && At(a, 2).j.JStr? && DynType16(At(a, 2).j.s)
   |                                                                                     ^

inv01_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv01_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Dyn? && Option<seq<char>>.None == n.marker && Option<seq<char>>.None == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<seq<char>>.None, n.seg, n.url) && 7362 == |n.kids| && ['c'] == n.seg.t && n.seg == Seg15C.S15Dyn(n.seg.key, n.seg.name, ['c']);
 
   |
10 | {
   | ^

inv01_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
  |
9 |   ensures Accept16(Strip15(n))
  |                   ^

router_state.dfy(110,12): Related location: this proposition could not be proved
    |
110 |     && Seg16(At(a, 0))
    |             ^

router_state.dfy(89,35): Related location: this proposition could not be proved
   |
89 |                        && At(a, 3).Def? && (At(a, 3).j.JNull? || (At(a, 3).j.JArr? && AllStr(At(a, 3).j.a)))
   |                                    ^^^^

inv01_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv01_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Str? && Option<seq<char>>.None == n.marker && Option<bool>.Some(false) == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<bool>.Some(false), n.seg, n.url) && 436 == |n.kids| && n.seg == Seg15C.S15Str(n.seg.s);
 
   |
10 | {
   | ^

inv01_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
  |
9 |   ensures Accept16(Strip15(n))
  |                   ^

router_state.dfy(115,24): Related location: this proposition could not be proved
    |
115 |     && (At(a, 4).Undef? || At(a, 4).j.JNum?)
    |                         ^^


Dafny program verifier finished with 0 verified, 3 errors
```

</details>

<sub>[Full report](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state) · checked `978b03d` against `6957daa` · 16 invariants sourced from `6957daa`</sub>
