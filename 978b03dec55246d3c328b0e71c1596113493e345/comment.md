<!-- olympix-check -->
<a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state"><img alt="Olympix: Blocked · 2 violations" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-2.png"></a>&nbsp;<a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 15.5.25 | 16.3.6 | major |
| `@next/mdx` | 15.3.1 | 16.3.6 | major |
| `@next/bundle-analyzer` | 15.3.1 | 16.3.6 | major |

**806 of 10,451 invariants impacted by this change:** 2 violated, 803 held, 1 passed. Nothing under the other 9,645 changed.

### 2 invariants violated

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state/C5TG"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> C5TG · Links on pages opened before a deploy are never refused by the new version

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

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state/3Y6K"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> 3Y6K · Images always load on pages opened before a deploy

Partner logos no longer load in a page opened before the deploy and zoomed out to 33% on a 1x screen. It asks for 16 px images, and `next` 16 refuses that width.

**Before, `next` 15.5.25**

```console
$ curl -s -D - -o /dev/null -H 'Accept: image/avif,image/webp,image/*,*/*;q=0.8' 'http://localhost:3311/_next/image?url=%2Fimages%2Findex%2Fproducts%2Fdatabase-dark.png&w=16&q=100'
HTTP/1.1 200 OK
Strict-Transport-Security:
Vary: Accept
Cache-Control: public, max-age=60, must-revalidate
ETag: FSWtDZ4CPMg-cNyRlZg2OwtkMOQVLCW2kQjtjeYbugY
Content-Type: image/webp
Content-Disposition: attachment; filename="database-dark.webp"
Content-Security-Policy: script-src 'none'; frame-src 'none'; sandbox;
X-Nextjs-Cache: STALE
Content-Length: 506
Date: Thu, 19 Nov 2026 03:34:44 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```

**After, `next` 16.3.6**

```console
$ curl -si -H 'Accept: image/avif,image/webp,image/*,*/*;q=0.8' 'http://localhost:3312/_next/image?url=%2Fimages%2Findex%2Fproducts%2Fdatabase-dark.png&w=16&q=100'
HTTP/1.1 400 Bad Request
Strict-Transport-Security:
Date: Thu, 19 Nov 2026 03:34:33 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

"w" parameter (width) of 16 is not allowed
```

The two halves were run apart. The test build has no partner data, so the widths were read from the logos of the live page.

**Found by** Differential run

<a href="https://demo-invariants.olympix.security/#/pr/supabase-router-state/3Y6K"><img alt="Open 3Y6K in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-in-olympix.png"></a>


<details><summary><b>16 of the 806 impacted invariants · 2 violated, 13 held, 1 passed</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| C5TG | [Links on pages opened before a deploy are never refused by the new version](https://demo-invariants.olympix.security/#/pr/supabase-router-state/C5TG) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| 3Y6K | [Images always load on pages opened before a deploy](https://demo-invariants.olympix.security/#/pr/supabase-router-state/3Y6K) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| BKF6 | [The proxy runs on every page request and never on API routes or build files](https://demo-invariants.olympix.security/#/pr/supabase-router-state/BKF6) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 4MSG | [A page with a markdown version always answers in markdown when the request prefers it](https://demo-invariants.olympix.security/#/pr/supabase-router-state/4MSG) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| ZDBT | [A request that accepts neither HTML nor markdown always gets a 406 that is never cached](https://demo-invariants.olympix.security/#/pr/supabase-router-state/ZDBT) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| V53V | [Adding .md to the URL of a page with a markdown version always returns that markdown](https://demo-invariants.olympix.security/#/pr/supabase-router-state/V53V) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 1PXR | [A first visit from another site always sets the first referrer cookie](https://demo-invariants.olympix.security/#/pr/supabase-router-state/1PXR) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 5H65 | [Every old URL always redirects where the first rule that names it says](https://demo-invariants.olympix.security/#/pr/supabase-router-state/5H65) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| ZFXJ | [Search engines can always index the docs and the blog, and never the dashboard](https://demo-invariants.olympix.security/#/pr/supabase-router-state/ZFXJ) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| Q7S1 | [/dashboard, /docs, /kb, /library and /design-system are always served by their own apps](https://demo-invariants.olympix.security/#/pr/supabase-router-state/Q7S1) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 7DEM | [The main pages always show the same content, whichever Next.js version builds them](https://demo-invariants.olympix.security/#/pr/supabase-router-state/7DEM) | <img alt="Passed" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-passed.png"> |
| AP4E | [The image optimizer never refuses an image of a newly opened page](https://demo-invariants.olympix.security/#/pr/supabase-router-state/AP4E) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 6TFA | [A .md URL without a markdown version always answers with the markdown 404](https://demo-invariants.olympix.security/#/pr/supabase-router-state/6TFA) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| RA0X | [The docs guides are always listed in /llms.txt and /llms-full.txt](https://demo-invariants.olympix.security/#/pr/supabase-router-state/RA0X) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 18AX | [Images are always available at every quality the site asks for](https://demo-invariants.olympix.security/#/pr/supabase-router-state/18AX) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| THDM | [The image optimizer always lets authors' pictures from other sites through](https://demo-invariants.olympix.security/#/pr/supabase-router-state/THDM) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

The other 790 [are in the report](https://demo-invariants.olympix.security/#/pr/supabase-router-state), all held.

**Held** means a formal proof, verified by Dafny, states it. **Passed** means it was checked before and after the change and no counterexample was found.

</details>

<details><summary>Verifier output</summary>

**C5TG · Links on pages opened before a deploy are never refused by the new version**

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

**3Y6K · Images always load on pages opened before a deploy**

```text
$ dafny verify image_widths.dfy

Dafny program verifier finished with 17 verified, 0 errors
```

</details>

<sub>[Full report](https://demo-invariants.olympix.security/#/pr/supabase-router-state) · checked `978b03d` against `6957daa` · 10,451 invariants sourced from `6957daa`</sub>
