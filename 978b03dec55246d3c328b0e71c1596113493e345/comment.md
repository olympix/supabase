<!-- olympix-check -->
<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state"><img alt="Olympix: Merge blocked · 2 violations. Open the report." src="https://img.shields.io/badge/Olympix-Merge_blocked_%C2%B7_2_violations-B42318?style=for-the-badge&labelColor=1F2328&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a> <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state"><img alt="Open the report in Olympix" src="https://img.shields.io/badge/Open_report_%E2%86%97-2D333B?style=for-the-badge"></a>

**Dependencies upgraded**

| Package | From | To | Bump |
|---|---|---|---|
| `next` | 15.5.25 | 16.3.6 | major |
| `@next/mdx` | 15.3.1 | 16.3.6 | major |
| `@next/bundle-analyzer` | 15.3.1 | 16.3.6 | major |

### 2 invariants violated

```mermaid
flowchart LR
  c1["flightRouterStateSchema<br/>index 4: boolean → number"]:::dep
  c2["images.imageSizes default<br/>16 removed"]:::dep
  y1["app/** server rendered pages<br/>read the header on every RSC request"]
  y2["lib/rewrites.js:23<br/>/docs served by the docs zone, still next 15"]
  y3["next.config.mjs:86<br/>images: no imageSizes set"]
  y4["components/Products/DatabaseVisual.tsx:65<br/>next/image srcset includes w=16"]
  t1["/blog, /partners/catalog, /blog/categories/product<br/>RSC requests to server rendered pages"]
  t4["/_next/image?w=16<br/>5 image URLs"]
  INV01["INV-01 violated<br/>Open pages can navigate after a deploy"]:::bad
  INV14["INV-14 violated<br/>Images on open pages load after a deploy"]:::bad
  c1 --> y1
  c1 --> y2
  y1 --> t1
  y2 --> t1
  t1 --> INV01
  c2 --> y3
  c2 --> y4
  y3 --> t4
  y4 --> t4
  t4 --> INV14
  classDef dep fill:#f6f8fa,stroke:#8c959f,color:#1f2328
  classDef bad fill:#fff5f5,stroke:#b42318,color:#82071e
```

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01"><img alt="Violation" src="https://img.shields.io/badge/Violation-B42318?style=flat-square"></a> INV-01 · Open pages can navigate after a deploy

`GET /partners/catalog from a next 15 tab returns 500 at head, 200 at base`

```diff
  request       GET /partners/catalog
                RSC: 1
                Next-Router-State-Tree: ["",{"children":["blog",{"children":["__PAGE__",{},null,null]},null,null]},null,null,true]
  from          prefetch from a next 15.5.25 tab opened on /blog before the deploy
+ base 15.5.25  200  text/x-component
- head 16.3.6   307 → 500  text/html
-               ⨯ Error: The router state header was sent but could not be parsed. (E10)
```
**Found by** differential run · **Proved by** Dafny, rejected at head for every next 15 header whose top node carries the root layout flag

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-01"><img alt="Open INV-01 in Olympix" src="https://img.shields.io/badge/Open_INV--01_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-14"><img alt="Violation" src="https://img.shields.io/badge/Violation-B42318?style=flat-square"></a> INV-14 · Images on open pages load after a deploy

`GET /_next/image?…&w=16 returns 400 at head, 200 at base`

```diff
  request       GET /_next/image?url=%2Fimages%2Findex%2Fproducts%2Fdatabase-dark.png&w=16&q=100
  from          srcset entry on the home page, rendered by 15.5.25 before the deploy
+ base 15.5.25  200  image/webp
- head 16.3.6   400  "w" parameter (width) of 16 is not allowed
```
**Found by** static check, differential run

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-14"><img alt="Open INV-14 in Olympix" src="https://img.shields.io/badge/Open_INV--14_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

### 1 behavior change to review

#### <a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/CHG-01"><img alt="Behavior change" src="https://img.shields.io/badge/Behavior_change-9A6700?style=flat-square"></a> CHG-01 · Optimized images are cached for 4 hours instead of 60 seconds

next 16 raised the default `images.minimumCacheTTL` from 60 seconds to 4 hours, and `next.config.mjs` does not set it. An image replaced at the same URL, such as a logo or a product shot, can stay stale for visitors for up to 4 hours.

```diff
  request       GET /_next/image?url=%2Fimages%2Findex%2Fproducts%2Fdatabase-dark.png&w=64&q=100
  from          an image on the home page, the same request to both servers
+ base 15.5.25  200  Cache-Control: public, max-age=60, must-revalidate
- head 16.3.6   200  Cache-Control: public, max-age=14400, must-revalidate
```
**Found by** static check, differential run · not covered by an invariant

<a href="https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/CHG-01"><img alt="Open CHG-01 in Olympix" src="https://img.shields.io/badge/Open_CHG--01_in_Olympix_%E2%86%97-1F2328?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkxLjQgMy4xIDE1LjQgMTUuNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2Ij48cGF0aCBkPSJNMTA1LjkxNCAzLjk5OTdDMTA1LjEzMyAzLjIxNzM1IDEwMy44NjcgMy4yMTczNSAxMDMuMDg1IDMuOTk5N0wxMDAuMjEyIDYuODc3OTFDOTkuNDMxIDcuNjYwMjYgOTkuNDMxIDguOTI4OSAxMDAuMjEyIDkuNzEzMDVDMTAwLjk5MyAxMC40OTU0IDEwMi4yNTkgMTAuNDk1NCAxMDMuMDQyIDkuNzEzMDVMMTA1LjkxNCA2LjgzNDg0QzEwNi42OTUgNi4wNTI0OSAxMDYuNjk1IDQuNzgzODUgMTA1LjkxNCAzLjk5OTdaIiBmaWxsPSIjZmZmZmZmIi8%2BPHBhdGggZD0iTTk3Ljk5MjkgMTEuOTM2M0M5Ny4yMTIgMTEuMTUzOSA5NS45NDU4IDExLjE1MzkgOTUuMTYzMiAxMS45MzYzTDkyLjI5MDUgMTQuODE0NUM5MS41MDk2IDE1LjU5NjkgOTEuNTA5NiAxNi44NjU1IDkyLjI5MDUgMTcuNjQ5NkM5My4wNzEzIDE4LjQzMiA5NC4zMzc1IDE4LjQzMiA5NS4xMjAyIDE3LjY0OTZMOTcuOTkyOSAxNC43NzE0Qzk4Ljc3MzggMTMuOTg5MSA5OC43NzM4IDEyLjcyMDQgOTcuOTkyOSAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik05Mi4yOTA1IDMuOTk5N0M5MS41MDk2IDQuNzgyMDYgOTEuNTA5NiA2LjA1MDY5IDkyLjI5MDUgNi44MzQ4NEw5NS4xNjMyIDkuNzEzMDVDOTUuOTQ0IDEwLjQ5NTQgOTcuMjEwMyAxMC40OTU0IDk3Ljk5MjkgOS43MTMwNUM5OC43NzM4IDguOTMwNjkgOTguNzczOCA3LjY2MjA2IDk3Ljk5MjkgNi44Nzc5MUw5NS4xMjAyIDMuOTk5N0M5NC4zMzkzIDMuMjE3MzUgOTMuMDczMSAzLjIxNzM1IDkyLjI5MDUgMy45OTk3WiIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDAuMjEyIDExLjkzNjNDOTkuNDMxIDEyLjcxODcgOTkuNDMxIDEzLjk4NzMgMTAwLjIxMiAxNC43NzE0TDEwMy4wODUgMTcuNjQ5NkMxMDMuODY1IDE4LjQzMiAxMDUuMTMyIDE4LjQzMiAxMDUuOTE0IDE3LjY0OTZDMTA2LjY5NSAxNi44NjczIDEwNi42OTUgMTUuNTk4NyAxMDUuOTE0IDE0LjgxNDVMMTAzLjA0MiAxMS45MzYzQzEwMi4yNjEgMTEuMTUzOSAxMDAuOTk1IDExLjE1MzkgMTAwLjIxMiAxMS45MzYzWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg%3D%3D"></a>

<details><summary>14 invariants hold</summary>

| | Invariant | Decided by |
|---|---|---|
| INV-02 | [Proxy runs on the same paths](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-02) | Static check |
| INV-03 | [Markdown when Accept prefers text/markdown](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-03) | Differential run |
| INV-04 | [406 when no servable type is accepted](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-04) | Differential run |
| INV-05 | [/&lt;page&gt;.md serves allowlisted markdown](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-05) | Differential run |
| INV-06 | [First referrer cookie on external visits](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-06) | Differential run |
| INV-07 | [Legacy redirects unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-07) | Static check, Differential run |
| INV-08 | [Configured response headers unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-08) | Static check, Differential run |
| INV-09 | [Zone rewrites unchanged](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-09) | Static check |
| INV-10 | [Key pages render the same content](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-10) | Differential run |
| INV-11 | [Images on new pages load](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-11) | Differential run |
| INV-12 | [.md without markdown gets the markdown 404](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-12) | Differential run |
| INV-13 | [llms.txt lists the docs guides](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-13) | Differential run |
| INV-15 | [Image qualities 75, 80, 100 accepted](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-15) | Static check, Differential run |
| INV-16 | [Remote images load](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state/INV-16) | Differential run |

</details>

<details><summary>Traces and proofs</summary>

**INV-01 · Open pages can navigate after a deploy**

Open tab across the deploy
```text
# next 15 tab opened on /blog, scrolled after the server moved to head
run 1  prefetch /partners/catalog: 20 × 307, then no response  ·  E10 logged 4x
run 2  prefetch /partners/catalog: 20 × 307, then no response  ·  E10 logged 4x
run 3  prefetch /partners/catalog: 20 × 307, then no response  ·  E10 logged 4x

# same tab, server left at base
run 1  prefetch /partners/catalog: 1 × 200  ·  E10 logged 0x
run 2  prefetch /partners/catalog: 1 × 200  ·  E10 logged 0x
run 3  prefetch /partners/catalog: 1 × 200  ·  E10 logged 0x

# browser console, run 1 at head
Failed to load resource: net::ERR_TOO_MANY_REDIRECTS
Failed to fetch RSC payload for http://127.0.0.1:3200/partners/catalog. Falling back to browser navigation.
```
Header replay, base vs head
```text
# captured next 15 header replayed, kind = navigation, first of 2 reps
path                         base 15.5.25           head 16.3.6
/                            200  text/x-component  307 → 200  text/x-component
/blog                        200  text/x-component  307 → 500  text/html  E10
/pricing                     200  text/x-component  307 → 200  text/x-component
/partners/catalog            200  text/x-component  307 → 500  text/html  E10
/customers                   200  text/html         307 → 200  text/html
/features                    200  text/html         307 → 200  text/html
/blog/categories/product     200  text/x-component  307 → 500  text/html  E10
/security                    200  text/html         307 → 200  text/html
/database                    200  text/x-component  307 → 200  text/x-component

# server log at head, /partners/catalog
⨯ Error: The router state header was sent but could not be parsed.
at m (.next/server/chunks/1364.js:5:133378)
at o (.next/server/chunks/1364.js:5:137097)
at p (.next/server/chunks/1364.js:6:4161)
```
Dafny
```text
proof attempt   INV01_AtHead   3 errors: postcondition could not be proved
counterexample  a header whose top node carries the root layout flag: [<segment>, {…}, null, null, false]. Index 4 is a boolean; next 16 expects a number.
violation       Head_Next15ClientRejected   verified
holds at base   Base_Next15ClientsAccepted   verified
scope           Head_Next15PlainAccepted   verified
router_state.dfy 21 verified, 0 errors
```

**INV-14 · Images on open pages load after a deploy**

Image requests from open pages
```text
# image URLs requested by pages rendered at base, sent to head: 126, refused 5
400  w=16  q=100  /images/index/products/database-dark.png
400  w=16  q=100  /images/index/products/database-light.png
400  w=16  q=75   /images/customers/logos/on-dark/flick-games.png
400  w=16  q=75   /images/customers/logos/on-light/flick-games.png
400  w=16  q=75   /images/customers/logos/on-dark/polymet.png

# the same URLs at base: 200 image/webp
```

**CHG-01 · Optimized images are cached for 4 hours instead of 60 seconds**

Image response headers, base vs head
```text
# /_next/image?url=%2Fimages%2Findex%2Fproducts%2Fdatabase-dark.png&w=64&q=100
#   sent twice to each server; the second answer comes from the optimizer's cache
side          status  cache-control                          x-nextjs-cache
base 15.5.25  200     public, max-age=60, must-revalidate    MISS then HIT
head 16.3.6   200     public, max-age=14400, must-revalidate MISS then HIT
```

</details>

<sub>[Full report](https://claude.ai/artifact/9SqRnD8Gn7ZGhW56GmLEKC#/pr/supabase-router-state) · checked `978b03d` against `6957daa` · 16 invariants sourced from `6957daa`</sub>
