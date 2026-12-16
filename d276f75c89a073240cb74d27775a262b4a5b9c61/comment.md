<!-- olympix-check -->
<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes"><img alt="Olympix: Blocked · 2 violations" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-2.png"></a>&nbsp;<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Code change** · Feature · 9 files · +371 −4

**10 of 9,135 invariants impacted by this change:** 2 violated, 8 held. Nothing under the other 9,125 changed.

### 2 invariants violated

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/KTTJ"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> KTTJ · Forgot password always ends on the form to choose a new password

At head, a recovery code in Forgot password signs the user in and goes to the original destination. `/reset-password` never opens.

```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(7,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(7,0): initial state:
 assume Factor.RecoveryCode == f;
 
  |
7 | {}
  | ^

inv_attempts.dfy(6,40): Related location: this is the postcondition that could not be proved
  |
6 |   ensures Dest(Head, ForgotPassword, f) == ResetPassword
  |                                         ^^
```

**Witness test at head**

```console
$ vitest run components/interfaces/SignIn/ForgotPasswordRecoveryCodeReset.witness.test.tsx
forgot-password recovery-code link: /sign-in-recovery-code?returnTo=%2Fproject%2Fexample
forgot-password router.push: "/project/example"

 × components/interfaces/SignIn/ForgotPasswordRecoveryCodeReset.witness.test.tsx > forgot-password: a recovery code ends on the new password form 231ms (retry x2)
   → expected "vi.fn()" to be called with arguments: [ ObjectContaining{…} ]

Received:

  1st vi.fn() call:

  [
-   ObjectContaining {
-     "pathname": "/reset-password",
-   },
+   "/project/example",
  ]


Number of calls: 1
```

**Found by** Dafny

<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/KTTJ"><img alt="Open KTTJ in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-in-olympix.png"></a>

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/BJ7G"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> BJ7G · A password reset is never recorded as a sign in

At head, a recovery code in Forgot password records `sign_in` and posts the login audit event (`/platform/profile/audit-login`).

```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(11,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(11,0): initial state:
 assume Factor.RecoveryCode == f;
 
   |
11 | {}
   | ^

inv_attempts.dfy(10,10): Related location: this is the postcondition that could not be proved
   |
10 |   ensures !LoggedAsSignIn(Head, ForgotPassword, f)
   |           ^
```

**Witness test at head**

```console
$ vitest run components/interfaces/SignIn/ForgotPasswordRecoveryCode.witness.test.tsx
 × components/interfaces/SignIn/ForgotPasswordRecoveryCode.witness.test.tsx > forgot-password: a recovery code is not recorded as a sign-in 184ms (retry x2)
   → expected "vi.fn()" to not be called at all, but actually been called 1 times

Received:

  1st vi.fn() call:

    Array [
      Object {},
    ]


Number of calls: 1
```

**Found by** Dafny

<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/BJ7G"><img alt="Open BJ7G in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-in-olympix.png"></a>


<details><summary><b>10 impacted invariants · 2 violated, 8 held</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| KTTJ | [Forgot password always ends on the form to choose a new password](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/KTTJ) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| BJ7G | [A password reset is never recorded as a sign in](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/BJ7G) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| 3Y46 | [Signing in with a second factor always lands on the page the user asked for](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/3Y46) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| TDJF | [Every sign in through a second factor is always recorded](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/TDJF) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 6ZCS | [Canceling at the second factor always signs the user out](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/6ZCS) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| R0P9 | [A user is never left on a second factor screen they cannot pass](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/R0P9) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| WPCC | [With recovery codes turned off, the second factor step only ever offers the authenticator](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/WPCC) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| YGZW | [The second factor form can never be submitted without a code](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/YGZW) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| 9WTX | [The sign up page never offers GitHub or ChatGPT once an email sign up succeeds](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/9WTX) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| QTWC | [A provider the sign up page leads with is never shown once an email sign up succeeds](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/QTWC) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

**Held** means a formal proof, verified by Dafny, states it.

</details>

<details><summary>Verifier output</summary>

**KTTJ · Forgot password always ends on the form to choose a new password**

```text
$ dafny verify recovery_flow.dfy

Dafny program verifier finished with 5 verified, 0 errors
```
```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(7,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(7,0): initial state:
 assume Factor.RecoveryCode == f;
 
  |
7 | {}
  | ^

inv_attempts.dfy(6,40): Related location: this is the postcondition that could not be proved
  |
6 |   ensures Dest(Head, ForgotPassword, f) == ResetPassword
  |                                         ^^

inv_attempts.dfy(11,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(11,0): initial state:
 assume Factor.RecoveryCode == f;
 
   |
11 | {}
   | ^

inv_attempts.dfy(10,10): Related location: this is the postcondition that could not be proved
   |
10 |   ensures !LoggedAsSignIn(Head, ForgotPassword, f)
   |           ^


Dafny program verifier finished with 0 verified, 2 errors
```

**BJ7G · A password reset is never recorded as a sign in**

```text
$ dafny verify recovery_flow.dfy

Dafny program verifier finished with 5 verified, 0 errors
```
```text
$ dafny verify --extract-counterexample inv_attempts.dfy
inv_attempts.dfy(7,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(7,0): initial state:
 assume Factor.RecoveryCode == f;
 
  |
7 | {}
  | ^

inv_attempts.dfy(6,40): Related location: this is the postcondition that could not be proved
  |
6 |   ensures Dest(Head, ForgotPassword, f) == ResetPassword
  |                                         ^^

inv_attempts.dfy(11,0): Error: a postcondition could not be proved on this return path
 Related counterexample:
 WARNING: the following counterexample may be inconsistent or invalid. See dafny.org/dafny/DafnyRef/DafnyRef#sec-counterexamples
 inv_attempts.dfy(11,0): initial state:
 assume Factor.RecoveryCode == f;
 
   |
11 | {}
   | ^

inv_attempts.dfy(10,10): Related location: this is the postcondition that could not be proved
   |
10 |   ensures !LoggedAsSignIn(Head, ForgotPassword, f)
   |           ^


Dafny program verifier finished with 0 verified, 2 errors
```

</details>

<sub>[Full report](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes) · checked `d276f75` against `4fe5879` · 9,135 invariants sourced from `ced974e`</sub>
