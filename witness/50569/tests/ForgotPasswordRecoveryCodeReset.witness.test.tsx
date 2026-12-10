import { fireEvent, screen, waitFor } from '@testing-library/react'
import { FeatureFlagContext } from 'common'
import type { ReactNode } from 'react'
import { beforeEach, expect, test, vi } from 'vitest'

import { SignInMfaForm } from './SignInMfaForm'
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
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}))
vi.mock('@/lib/telemetry/track', () => ({ useTrack: () => vi.fn() }))
vi.mock('@/data/misc/audit-login-mutation', () => ({
  useAddLoginEvent: () => ({ mutate: addLoginEvent }),
}))

const session = {
  access_token: 'access',
  token_type: 'bearer',
  expires_in: 3600,
  refresh_token: 'refresh',
  user: { id: 'user', aud: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '' },
}

beforeEach(() => {
  vi.restoreAllMocks()
  push.mockReset()
  replace.mockReset()
  addLoginEvent.mockReset()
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
  vi.spyOn(auth.mfa.recoveryCodes, 'getStatus').mockResolvedValue({
    data: { id: 'codes-a', type: 'recovery_code', remaining: 3, total: 10 },
    error: null,
  } as any)
  vi.spyOn(auth.mfa.recoveryCodes, 'verify').mockResolvedValue({ data: session, error: null } as any)
})

const withFlags = (children: ReactNode) => (
  <FeatureFlagContext.Provider
    value={{ configcat: { enableAuthRecoveryCodes: true }, posthog: {}, hasLoaded: true }}
  >
    {children}
  </FeatureFlagContext.Provider>
)

const useRecoveryCode = async (start: string, context: 'forgot-password' | 'sign-in') => {
  window.history.replaceState({}, '', start)
  const mfa = customRender(withFlags(<SignInMfaForm context={context} />))
  const link = await screen.findByRole('link', { name: 'Authenticate using a recovery code' })
  const href = link.getAttribute('href') ?? ''
  console.log(`${context} recovery-code link: ${href}`)
  mfa.unmount()

  window.history.replaceState({}, '', href)
  customRender(withFlags(<SignInRecoveryCodeForm />))
  fireEvent.change(await screen.findByLabelText('Recovery code'), {
    target: { value: 'sample-code' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Verify' }))
  await waitFor(() => expect(push).toHaveBeenCalled())
  console.log(`${context} router.push: ${JSON.stringify(push.mock.calls[0][0])}`)
}

test('forgot-password: a recovery code ends on the new password form', async () => {
  await useRecoveryCode('/forgot-password-mfa?returnTo=%2Fproject%2Fexample', 'forgot-password')
  expect(push).toHaveBeenCalledWith(expect.objectContaining({ pathname: '/reset-password' }))
})

test('sign-in (control): a recovery code lands on the destination and records one sign-in', async () => {
  await useRecoveryCode('/sign-in-mfa?returnTo=%2Fproject%2Fexample', 'sign-in')
  expect(push).toHaveBeenCalledWith('/project/example')
  expect(addLoginEvent).toHaveBeenCalledTimes(1)
})
