<!-- olympix-check -->
<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap"><img alt="Olympix: Blocked · 2 violations" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-2.png"></a>&nbsp;<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 16.3.6 | 16.4.3 | minor |
| `@next/env, @next/swc-*` (transitive) | 16.3.6 | 16.4.3 | minor |
| `sharp` (transitive) | 0.35.4 | 0.35.5 | patch |

### 2 invariants violated

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-01"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> INV-01 · Every /features page is in the sitemap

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

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-01"><img alt="Open INV-01 in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-INV-01.png"></a>

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-04"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> INV-04 · The sitemap is the same wherever the site is built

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

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-04"><img alt="Open INV-04 in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-INV-04.png"></a>


<details><summary><b>9 invariants · 2 violated, 6 held, 1 not checked</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| INV-01 | [Every /features page is in the sitemap](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-01) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| INV-02 | [Other sitemap entries unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-02) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-03 | [Every /features page is prerendered](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-03) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-04 | [The sitemap is the same wherever the site is built](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-04) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| INV-05 | [Posts, stories, events and alternatives listed](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-05) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-06 | [Static App Router pages listed](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-06) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-08 | [Redirects, rewrites and headers compile the same](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-08) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-09 | [Image settings unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-09) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-07 | [Partner catalog pages are in the sitemap](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-07) | <img alt="Not checked" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-not-checked.png"> |

<img alt="Not checked" height="14" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-not-checked.png"> Not checked: this upgrade does not change code these invariants cover, so they were not checked on this PR.

</details>

<details><summary>Verifier output</summary>

**INV-01 · Every /features page is in the sitemap**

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

**INV-04 · The sitemap is the same wherever the site is built**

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

<sub>[Full report](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap) · checked `ef45cf8` against `d4b9d12` · 9 invariants sourced from `d4b9d12`</sub>
