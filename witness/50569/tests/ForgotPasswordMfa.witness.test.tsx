import { fireEvent, screen, waitFor } from '@testing-library/react'
import { FeatureFlagContext } from 'common'
import { beforeEach, expect, test, vi } from 'vitest'

import { SignInMfaForm } from './SignInMfaForm'
import { auth } from '@/lib/gotrue'
import { customRender } from '@/tests/lib/custom-render'

const { push, replace, addLoginEvent } = vi.hoisted(() => ({
  push: vi.fn(),
  replace: vi.fn(),
  addLoginEvent: vi.fn(),
}))
vi.mock('next/router', () => ({
  useRouter: () => ({ push, replace, query: { returnTo: '/project/example' } }),
}))
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams('returnTo=%2Fproject%2Fexample'),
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
  window.history.replaceState({}, '', '/forgot-password-mfa?returnTo=%2Fproject%2Fexample')
  vi.spyOn(auth.mfa, 'listFactors').mockResolvedValue({
    data: {
      all: [],
      totp: [
        { id: 'factor-a', factor_type: 'totp', status: 'verified', created_at: '', updated_at: '' },
      ],
      phone: [],
      webauthn: [],
      recovery_code: [],
    },
    error: null,
  } as any)
  vi.spyOn(auth.mfa, 'challengeAndVerify').mockResolvedValue({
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

const enterCode = async (context: 'forgot-password' | 'sign-in') => {
  customRender(
    <FeatureFlagContext.Provider
      value={{ configcat: { enableAuthRecoveryCodes: true }, posthog: {}, hasLoaded: true }}
    >
      <SignInMfaForm context={context} />
    </FeatureFlagContext.Provider>
  )
  fireEvent.change(await screen.findByPlaceholderText('XXXXXX'), { target: { value: '123456' } })
  await waitFor(() => expect(push).toHaveBeenCalled())
}

test('forgot-password: an authenticator code opens the password reset form', async () => {
  await enterCode('forgot-password')
  expect(push).toHaveBeenCalledWith({
    pathname: '/reset-password',
    query: { returnTo: '/project/example' },
  })
})

test('forgot-password: an authenticator code is not recorded as a sign-in', async () => {
  await enterCode('forgot-password')
  expect(addLoginEvent).not.toHaveBeenCalled()
})

test('sign-in (control): an authenticator code goes to the destination and records a sign-in', async () => {
  await enterCode('sign-in')
  expect(push).toHaveBeenCalledWith('/project/example')
  expect(addLoginEvent).toHaveBeenCalled()
})
