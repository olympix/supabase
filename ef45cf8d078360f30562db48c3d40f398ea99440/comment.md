<!-- olympix-check -->
<a href="https://demo-invariants.olympix.security/#/pr/supabase-sitemap"><img alt="Olympix: Blocked · 2 violations" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-2.png"></a>&nbsp;<a href="https://demo-invariants.olympix.security/#/pr/supabase-sitemap"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 16.3.6 | 16.4.3 | minor |
| `@next/env, @next/swc-*` (transitive) | 16.3.6 | 16.4.3 | minor |
| `sharp` (transitive) | 0.35.4 | 0.35.5 | patch |

**3,723 of 9,597 invariants impacted by this change:** 2 violated, 924 held, 2,797 passed. Nothing under the other 5,874 changed.

### 2 invariants violated

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-sitemap/A3RQ"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> A3RQ · Every /features page is always listed in the sitemap

At head, an adapter build, as on Vercel, lists none of the /features pages in sitemap_www.xml.

```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(11,2): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(10,0): initial state:
 assume exists boundVar0: seq<char> :: Mode.Adapter == m && boundVar0 in slugs && 1 == |boundVar0|;
 
   |
11 |   if m == Plain { Head_Laptop_EveryFeatureListed(h, slugs); }   // goes through
   |   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

inv_attempts.dfy(9,51): Related location: this is the postcondition that could not be proved
  |
9 |   ensures SitemapFeatures(Next16_4_3, m, h, slugs) == slugs
  |                                                    ^^
```

**Found by** Dafny

<a href="https://demo-invariants.olympix.security/#/pr/supabase-sitemap/A3RQ"><img alt="Open A3RQ in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-in-olympix.png"></a>

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-sitemap/GV9C"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> GV9C · The sitemap always lists the same pages, wherever the site is built

At head, the local and the Vercel sitemap differ as soon as there is one feature page.

```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(17,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(17,0): initial state:
 assume exists boundVar0: seq<char> :: boundVar0 in slugs && 1 == |boundVar0|;
 inv_attempts.dfy(18,42):
 assume exists boundVar0: seq<char> :: boundVar0 in slugs && 1 == |boundVar0|;
 
   |
17 | {
   | ^

inv_attempts.dfy(16,55): Related location: this is the postcondition that could not be proved
   |
16 |   ensures SitemapFeatures(Next16_4_3, Plain, h, slugs) == SitemapFeatures(Next16_4_3, Adapter, h, slugs)
   |                                                        ^^
```

**Found by** Dafny

<a href="https://demo-invariants.olympix.security/#/pr/supabase-sitemap/GV9C"><img alt="Open GV9C in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-in-olympix.png"></a>


<details><summary><b>8 of the 3,723 impacted invariants · 2 violated, 5 held, 1 passed</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| A3RQ | [Every /features page is always listed in the sitemap](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/A3RQ) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| GV9C | [The sitemap always lists the same pages, wherever the site is built](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/GV9C) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| 473M | [Every page outside /features always keeps its place in the sitemap](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/473M) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| Z2MJ | [Every /features page is always ready as HTML before anyone visits it](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/Z2MJ) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 40FT | [Every published blog post, customer story, event and alternatives page is always listed in the sitemap](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/40FT) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| C30C | [Every page with a fixed URL is always listed in the sitemap](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/C30C) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| SFFP | [Redirects, rewrites and response headers always follow the rules in your code](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/SFFP) | <img alt="Passed" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-passed.png"> |
| 952J | [Images are always served at the sizes and qualities the site asks for](https://demo-invariants.olympix.security/#/pr/supabase-sitemap/952J) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

The other 3,715 [are in the report](https://demo-invariants.olympix.security/#/pr/supabase-sitemap): 919 held, 2,796 passed.

**Held** means a formal proof, verified by Dafny, states it. **Passed** means it was checked before and after the change and no counterexample was found.

</details>

<details><summary>Verifier output</summary>

**A3RQ · Every /features page is always listed in the sitemap**

```text
$ dafny verify sitemap_layout.dfy

Dafny program verifier finished with 8 verified, 0 errors
```
```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(11,2): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(10,0): initial state:
 assume exists boundVar0: seq<char> :: Mode.Adapter == m && boundVar0 in slugs && 1 == |boundVar0|;
 
   |
11 |   if m == Plain { Head_Laptop_EveryFeatureListed(h, slugs); }   // goes through
   |   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

inv_attempts.dfy(9,51): Related location: this is the postcondition that could not be proved
  |
9 |   ensures SitemapFeatures(Next16_4_3, m, h, slugs) == slugs
  |                                                    ^^

inv_attempts.dfy(17,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(17,0): initial state:
 assume exists boundVar0: seq<char> :: boundVar0 in slugs && 1 == |boundVar0|;
 inv_attempts.dfy(18,42):
 assume exists boundVar0: seq<char> :: boundVar0 in slugs && 1 == |boundVar0|;
 
   |
17 | {
   | ^

inv_attempts.dfy(16,55): Related location: this is the postcondition that could not be proved
   |
16 |   ensures SitemapFeatures(Next16_4_3, Plain, h, slugs) == SitemapFeatures(Next16_4_3, Adapter, h, slugs)
   |                                                        ^^


Dafny program verifier finished with 0 verified, 2 errors
```

**GV9C · The sitemap always lists the same pages, wherever the site is built**

```text
$ dafny verify sitemap_layout.dfy

Dafny program verifier finished with 8 verified, 0 errors
```
```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(11,2): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(10,0): initial state:
 assume exists boundVar0: seq<char> :: Mode.Adapter == m && boundVar0 in slugs && 1 == |boundVar0|;
 
   |
11 |   if m == Plain { Head_Laptop_EveryFeatureListed(h, slugs); }   // goes through
   |   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

inv_attempts.dfy(9,51): Related location: this is the postcondition that could not be proved
  |
9 |   ensures SitemapFeatures(Next16_4_3, m, h, slugs) == slugs
  |                                                    ^^

inv_attempts.dfy(17,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(17,0): initial state:
 assume exists boundVar0: seq<char> :: boundVar0 in slugs && 1 == |boundVar0|;
 inv_attempts.dfy(18,42):
 assume exists boundVar0: seq<char> :: boundVar0 in slugs && 1 == |boundVar0|;
 
   |
17 | {
   | ^

inv_attempts.dfy(16,55): Related location: this is the postcondition that could not be proved
   |
16 |   ensures SitemapFeatures(Next16_4_3, Plain, h, slugs) == SitemapFeatures(Next16_4_3, Adapter, h, slugs)
   |                                                        ^^


Dafny program verifier finished with 0 verified, 2 errors
```

</details>

<sub>[Full report](https://demo-invariants.olympix.security/#/pr/supabase-sitemap) · checked `ef45cf8` against `d4b9d12` · 9,597 invariants sourced from `d4b9d12`</sub>
