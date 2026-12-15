<!-- olympix-check -->
<a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state"><img alt="Olympix: Blocked · 1 violation" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-1.png"></a>&nbsp;<a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 15.5.25 | 16.3.6 | major |
| `@next/mdx` | 15.3.1 | 16.3.6 | major |
| `@next/bundle-analyzer` | 15.3.1 | 16.3.6 | major |

**807 of 10,468 invariants impacted by this change:** 1 violated, 806 still hold. Nothing under the other 9,661 changed.

### 1 invariant violated

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state/C5TG"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> C5TG · Links always keep working on pages opened before a deploy

`next` 16 rejects every header a Next 15 page sends when its top node carries the root layout flag.

```text
$ dafny verify --extract-counterexample open_pages_attempt.dfy
open_pages_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 open_pages_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Str? && Option<seq<char>>.None == n.marker && Option<bool>.Some(false) == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<bool>.Some(false), n.seg, n.url) && 436 == |n.kids| && n.seg == Seg15C.S15Str(n.seg.s);
 
   |
10 | {
   | ^

open_pages_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
  |
9 |   ensures Accept16(Strip15(n))
  |                   ^

router_state.dfy(115,24): Related location: this proposition could not be proved
    |
115 |     && (At(a, 4).Undef? || At(a, 4).j.JNum?)
    |                         ^^
```

**Found by** Dafny

<a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state/C5TG"><img alt="Open C5TG in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-in-olympix.png"></a>


<details><summary><b>16 of the 807 impacted invariants · 1 violated, 15 held</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| C5TG | [Links always keep working on pages opened before a deploy](https://demo-invariants.olympix.security/#/pr/supabase-router-state/C5TG) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| BKF6 | [The proxy runs on every page request and never on API routes or static files](https://demo-invariants.olympix.security/#/pr/supabase-router-state/BKF6) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 4MSG | [A page with a markdown version always answers in markdown when the request prefers it](https://demo-invariants.olympix.security/#/pr/supabase-router-state/4MSG) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| ZDBT | [A request that accepts neither HTML nor markdown always gets a 406 that is never cached](https://demo-invariants.olympix.security/#/pr/supabase-router-state/ZDBT) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| V53V | [Adding .md to the URL of a page with a markdown version always returns that markdown](https://demo-invariants.olympix.security/#/pr/supabase-router-state/V53V) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 1PXR | [A visitor arriving from another site always gets the first referrer cookie](https://demo-invariants.olympix.security/#/pr/supabase-router-state/1PXR) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 5H65 | [Every old URL always redirects to the page that replaced it](https://demo-invariants.olympix.security/#/pr/supabase-router-state/5H65) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| ZFXJ | [Search engines can always index the docs and the blog, and never the dashboard](https://demo-invariants.olympix.security/#/pr/supabase-router-state/ZFXJ) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| Q7S1 | [/dashboard, /docs, /kb, /library and /design-system are always served by their own apps](https://demo-invariants.olympix.security/#/pr/supabase-router-state/Q7S1) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 7DEM | [The main pages always show the same content, whichever Next.js version builds them](https://demo-invariants.olympix.security/#/pr/supabase-router-state/7DEM) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| AP4E | [Every image on a newly opened page always loads](https://demo-invariants.olympix.security/#/pr/supabase-router-state/AP4E) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 6TFA | [A .md URL without a markdown version always answers with the markdown 404](https://demo-invariants.olympix.security/#/pr/supabase-router-state/6TFA) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| RA0X | [The docs guides are always listed in /llms.txt and /llms-full.txt](https://demo-invariants.olympix.security/#/pr/supabase-router-state/RA0X) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 3Y6K | [Images always load on pages opened before a deploy](https://demo-invariants.olympix.security/#/pr/supabase-router-state/3Y6K) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 18AX | [Images are always available at every quality the site asks for](https://demo-invariants.olympix.security/#/pr/supabase-router-state/18AX) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| THDM | [Images hosted on other sites always load](https://demo-invariants.olympix.security/#/pr/supabase-router-state/THDM) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

The other 791 impacted invariants [are in the report](https://demo-invariants.olympix.security/#/pr/supabase-router-state), and they all still hold. 264 more tests this change reaches could not be decided and are not counted: they need a running stack.

</details>

<details><summary>Verifier output</summary>

**C5TG · Links always keep working on pages opened before a deploy**

```text
$ dafny verify router_state.dfy

Dafny program verifier finished with 21 verified, 0 errors
```
```text
$ dafny verify --extract-counterexample open_pages_attempt.dfy
open_pages_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 open_pages_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Dyn? && Option<seq<char>>.None == n.marker && Option<seq<char>>.None == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<seq<char>>.None, n.seg, n.url) && 7362 == |n.kids| && ['c', 'i'] == n.seg.t && n.seg == Seg15C.S15Dyn(n.seg.key, n.seg.name, ['c', 'i']);
 
   |
10 | {
   | ^

open_pages_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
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

open_pages_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 open_pages_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Dyn? && Option<seq<char>>.None == n.marker && Option<seq<char>>.None == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<seq<char>>.None, n.seg, n.url) && 7362 == |n.kids| && ['c'] == n.seg.t && n.seg == Seg15C.S15Dyn(n.seg.key, n.seg.name, ['c']);
 
   |
10 | {
   | ^

open_pages_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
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

open_pages_attempt.dfy(10,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 open_pages_attempt.dfy(10,0): initial state:
 assume n.Node15? && n.seg.S15Str? && Option<seq<char>>.None == n.marker && Option<bool>.Some(false) == n.rootLayout && n == Node15.Node15(n.kids, Option<seq<char>>.None, Option<bool>.Some(false), n.seg, n.url) && 436 == |n.kids| && n.seg == Seg15C.S15Str(n.seg.s);
 
   |
10 | {
   | ^

open_pages_attempt.dfy(9,18): Related location: this is the postcondition that could not be proved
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

<sub>[Full report](https://demo-invariants.olympix.security/#/pr/supabase-router-state) · checked `978b03d` against `6957daa` · 10,468 invariants sourced from `6957daa`</sub>
