<!-- olympix-check -->
<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes"><img alt="Olympix: Blocked · 2 violations" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/status-blocked-2.png"></a>&nbsp;<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes"><img alt="Open the report in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-report.png"></a>

**Code change** · Feature · 9 files · +371 −4

Checked against 9,415 invariants: 10 reached by this change, 2 violated, 8 held. The other 9,405 are not reached by this change, so they hold.

### 2 invariants violated

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-01"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> INV-01 · Forgot password ends on the new password form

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

<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-01"><img alt="Open INV-01 in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-INV-01.png"></a>

#### <a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-02"><img alt="Violation" height="20" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/violation.png"></a> INV-02 · Forgot password is never recorded as a sign in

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

<a href="https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-02"><img alt="Open INV-02 in Olympix" height="28" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/open-INV-02.png"></a>


<details><summary><b>10 invariants · 2 violated, 8 held</b></summary>

| ID | Invariant | Check |
|---|---|:-:|
| INV-01 | [Forgot password ends on the new password form](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-01) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| INV-02 | [Forgot password is never recorded as a sign in](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-02) | <img alt="Violated" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-violated.png"> |
| INV-03 | [Sign in with a second factor lands where the user was going](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-03) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-04 | [A sign in through the second factor is recorded](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-04) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-05 | [Cancel at the second factor signs the user out](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-05) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-06 | [No second factor screen strands the user](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-06) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| INV-07 | [With recovery codes off, the second factor step is unchanged](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/INV-07) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| M-03465 | [The MFA code is required](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/M-03465) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| M-07557 | [Hides social sign-up options after email sign-up succeeds](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/M-07557) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |
| M-07558 | [Hides the focused provider after email sign-up succeeds](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes/M-07558) | <img alt="Held" height="16" src="https://github.com/olympix/supabase/raw/olympix-results/assets/v2/check-held.png"> |

</details>

<details><summary>Verifier output</summary>

**INV-01 · Forgot password ends on the new password form**

```text
$ dafny verify recovery_flow.dfy

Dafny program verifier finished with 6 verified, 0 errors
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

**INV-02 · Forgot password is never recorded as a sign in**

```text
$ dafny verify recovery_flow.dfy

Dafny program verifier finished with 6 verified, 0 errors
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

<sub>[Full report](https://demo-invariants.olympix.security/#/pr/supabase-recovery-codes) · checked `d276f75` against `4fe5879` · 9,415 invariants sourced from `ced974e`</sub>
