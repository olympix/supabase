import { fireEvent, screen, waitFor } from '@testing-library/react'
import { FeatureFlagContext } from 'common'
import { beforeEach, expect, test, vi } from 'vitest'

import { SignInRecoveryCodeForm } from './SignInRecoveryCodeForm'
import { auth } from '@/lib/gotrue'
import { customRender } from '@/tests/lib/custom-render'

const { push, replace, addLoginEvent } = vi.hoisted(() => ({
  push: vi.fn(),
  replace: vi.fn(),
  addLoginEvent: vi.fn(),
}))
vi.mock('next/router', () => ({
  useRouter: () => ({
    push,
    replace,
    query: Object.fromEntries(new URLSearchParams(window.location.search)),
  }),
}))
vi.mock('@/lib/telemetry/track', () => ({ useTrack: () => vi.fn() }))
vi.mock('@/data/misc/audit-login-mutation', () => ({
  useAddLoginEvent: () => ({ mutate: addLoginEvent }),
}))

beforeEach(() => {
  vi.restoreAllMocks()
  push.mockReset()
  replace.mockReset()
  addLoginEvent.mockReset()
  window.history.replaceState(
    {},
    '',
    '/sign-in-recovery-code?context=forgot-password&returnTo=%2Fproject%2Fexample'
  )
  vi.spyOn(auth.mfa.recoveryCodes, 'getStatus').mockResolvedValue({
    data: { id: 'codes-a', type: 'recovery_code', remaining: 3, total: 10 },
    error: null,
  } as any)
  vi.spyOn(auth.mfa.recoveryCodes, 'verify').mockResolvedValue({
    data: {
      access_token: 'access',
      token_type: 'bearer',
      expires_in: 3600,
      refresh_token: 'refresh',
      user: { id: 'user', aud: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '' },
    },
    error: null,
  } as any)
})

test('forgot-password: a recovery code is not recorded as a sign-in', async () => {
  customRender(
    <FeatureFlagContext.Provider
      value={{ configcat: { enableAuthRecoveryCodes: true }, posthog: {}, hasLoaded: true }}
    >
      <SignInRecoveryCodeForm />
    </FeatureFlagContext.Provider>
  )
  fireEvent.change(await screen.findByLabelText('Recovery code'), {
    target: { value: 'sample-code' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Verify' }))
  await waitFor(() => expect(push).toHaveBeenCalled())
  expect(addLoginEvent).not.toHaveBeenCalled()
})
