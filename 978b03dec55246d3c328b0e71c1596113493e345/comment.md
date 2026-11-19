<!-- olympix-check -->
<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state"><img alt="Olympix: Blocked · 1 violation. Open the report." src="https://img.shields.io/badge/Olympix-Blocked_%C2%B7_1_violation-B42318?style=for-the-badge&labelColor=1F2328&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a> <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state"><img alt="Open the report in Olympix" src="https://img.shields.io/badge/Open_report_%E2%86%97-2D333B?style=for-the-badge"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 15.5.25 | 16.3.6 | major |
| `@next/mdx` | 15.3.1 | 16.3.6 | major |
| `@next/bundle-analyzer` | 15.3.1 | 16.3.6 | major |

**Checked against** 16 invariants that cover code this upgrade changes: INV-01 to INV-16.

### 1 invariant violated

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01"><img alt="Violation" src="https://img.shields.io/badge/Violation-B42318?style=flat-square"></a> INV-01 · Links keep working on pages opened before a deploy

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

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01"><img alt="Open INV-01 in Olympix" src="https://img.shields.io/badge/Open_INV--01_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

<details><summary>15 invariants hold</summary>

| | Invariant | Decided by |
|---|---|---|
| INV-02 | [Proxy runs on the same paths](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-02) | Static check |
| INV-03 | [Markdown when Accept prefers text/markdown](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-03) | Differential run |
| INV-04 | [406 when no servable type is accepted](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-04) | Differential run |
| INV-05 | [/&lt;page&gt;.md serves allowlisted markdown](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-05) | Differential run |
| INV-06 | [First referrer cookie on external visits](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-06) | Differential run |
| INV-07 | [Legacy redirects unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-07) | Differential run |
| INV-08 | [Configured response headers unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-08) | Differential run |
| INV-09 | [Zone rewrites unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-09) | Static check |
| INV-10 | [Key pages render the same content](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-10) | Differential run |
| INV-11 | [Images on new pages load](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-11) | Differential run |
| INV-12 | [.md without markdown gets the markdown 404](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-12) | Differential run |
| INV-13 | [llms.txt lists the docs guides](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-13) | Differential run |
| INV-14 | [Images keep loading on pages opened before a deploy](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-14) | Differential run |
| INV-15 | [Image qualities 75, 80, 100 accepted](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-15) | Differential run |
| INV-16 | [Remote images load](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-16) | Differential run |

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
