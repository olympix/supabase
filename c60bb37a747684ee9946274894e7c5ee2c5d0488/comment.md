<!-- olympix-check -->
<a href="https://demo-invariants.olympix.security/#/pr/supabase-control"><img alt="Olympix: Passed · no violations" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-passed-no-violations.png"></a>&nbsp;<a href="https://demo-invariants.olympix.security/#/pr/supabase-control"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` (apps/www, apps/docs) | 15.5.21 | 15.5.25 | patch |
| `next` (catalog: Studio and the other Next apps) | 16.2.11 | 16.3.5 | minor |
| `@next/env, @next/swc-*` (transitive) | 15.5.21 | 15.5.25 | patch |

**3,358 of 8,697 invariants impacted by this change:** 798 held, 2,560 passed. Nothing under the other 5,339 changed.

<details><summary><b>16 of the 3,358 impacted invariants · 15 held, 1 passed</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| C5TG | [Links on pages opened before a deploy are never refused by the new version](https://demo-invariants.olympix.security/#/pr/supabase-control/C5TG) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| BKF6 | [The proxy runs on every page request and never on API routes or build files](https://demo-invariants.olympix.security/#/pr/supabase-control/BKF6) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 4MSG | [A page with a markdown version always answers in markdown when the request prefers it](https://demo-invariants.olympix.security/#/pr/supabase-control/4MSG) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| ZDBT | [A request that accepts neither HTML nor markdown always gets a 406 that is never cached](https://demo-invariants.olympix.security/#/pr/supabase-control/ZDBT) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| V53V | [Adding .md to the URL of a page with a markdown version always returns that markdown](https://demo-invariants.olympix.security/#/pr/supabase-control/V53V) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 1PXR | [A first visit from another site always sets the first referrer cookie](https://demo-invariants.olympix.security/#/pr/supabase-control/1PXR) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 5H65 | [Every old URL always redirects where the first rule that names it says](https://demo-invariants.olympix.security/#/pr/supabase-control/5H65) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| ZFXJ | [Search engines can always index the docs and the blog, and never the dashboard](https://demo-invariants.olympix.security/#/pr/supabase-control/ZFXJ) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| Q7S1 | [/dashboard, /docs, /kb, /library and /design-system are always served by their own apps](https://demo-invariants.olympix.security/#/pr/supabase-control/Q7S1) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 7DEM | [The main pages always show the same content, whichever Next.js version builds them](https://demo-invariants.olympix.security/#/pr/supabase-control/7DEM) | <img alt="Passed" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-passed.png"> |
| AP4E | [The image optimizer never refuses an image of a newly opened page](https://demo-invariants.olympix.security/#/pr/supabase-control/AP4E) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 6TFA | [A .md URL without a markdown version always answers with the markdown 404](https://demo-invariants.olympix.security/#/pr/supabase-control/6TFA) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| RA0X | [The docs guides are always listed in /llms.txt and /llms-full.txt](https://demo-invariants.olympix.security/#/pr/supabase-control/RA0X) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 3Y6K | [Images always load on pages opened before a deploy](https://demo-invariants.olympix.security/#/pr/supabase-control/3Y6K) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 18AX | [Images are always available at every quality the site asks for](https://demo-invariants.olympix.security/#/pr/supabase-control/18AX) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| THDM | [The image optimizer always lets authors' pictures from other sites through](https://demo-invariants.olympix.security/#/pr/supabase-control/THDM) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

The other 3,342 [are in the report](https://demo-invariants.olympix.security/#/pr/supabase-control): 783 held, 2,559 passed.

**Held** means a formal proof, verified by Dafny, states it. **Passed** means it was checked before and after the change and no counterexample was found.

</details>

<sub>[Full report](https://demo-invariants.olympix.security/#/pr/supabase-control) · checked `c60bb37` against `c9e0359` · 8,697 invariants sourced from `c9e0359`</sub>
