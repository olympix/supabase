<!-- olympix-check -->
<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap"><img alt="Olympix: Merge blocked · 2 violations. Open the report." src="https://img.shields.io/badge/Olympix-Merge_blocked_%C2%B7_2_violations-B42318?style=for-the-badge&labelColor=1F2328&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a> <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap"><img alt="Open the report in Olympix" src="https://img.shields.io/badge/Open_report_%E2%86%97-2D333B?style=for-the-badge"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 16.3.6 | 16.4.3 | minor |
| `@next/env, @next/swc-*` (transitive) | 16.3.6 | 16.4.3 | minor |
| `sharp` (transitive) | 0.35.4 | 0.35.5 | patch |

### 2 invariants violated

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-01"><img alt="Violation" src="https://img.shields.io/badge/Violation-B42318?style=flat-square"></a> INV-01 · Every /features page is in the sitemap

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

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-01"><img alt="Open INV-01 in Olympix" src="https://img.shields.io/badge/Open_INV--01_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-04"><img alt="Violation" src="https://img.shields.io/badge/Violation-B42318?style=flat-square"></a> INV-04 · The sitemap is the same wherever the site is built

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

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-04"><img alt="Open INV-04 in Olympix" src="https://img.shields.io/badge/Open_INV--04_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-07"><img alt="Already failing" src="https://img.shields.io/badge/Already_failing-59636E?style=flat-square"></a> INV-07 · Partner catalog pages are in the sitemap

No /partners/catalog/<slug> page is ever listed, at base and at head.

Failing before this upgrade too, so it does not block the merge.

**Found by** Dafny

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-07"><img alt="Open INV-07 in Olympix" src="https://img.shields.io/badge/Open_INV--07_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

<details><summary>6 invariants hold</summary>

| | Invariant | Decided by |
|---|---|---|
| INV-02 | [Other sitemap entries unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-02) | Static check |
| INV-03 | [Every /features page is prerendered](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-03) | Static check |
| INV-05 | [Posts, stories, events and alternatives listed](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-05) | Static check |
| INV-06 | [Static App Router pages listed](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-06) | Static check |
| INV-08 | [Redirects, rewrites and headers compile the same](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-08) | Static check |
| INV-09 | [Image settings unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap/INV-09) | Static check |

</details>

<details><summary>Verifier output</summary>

**INV-01 · Every /features page is in the sitemap**

```text
$ dafny verify sitemap_layout.dfy

Dafny program verifier finished with 9 verified, 0 errors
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

Dafny program verifier finished with 9 verified, 0 errors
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

**INV-07 · Partner catalog pages are in the sitemap**

```text
$ dafny verify sitemap_layout.dfy

Dafny program verifier finished with 9 verified, 0 errors
```

</details>

<sub>[Full report](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-sitemap) · checked `ef45cf8` against `d4b9d12` · 9 invariants sourced from `d4b9d12`</sub>
