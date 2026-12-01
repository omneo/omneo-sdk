import { afterEach, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest'
import { Omneo } from '@omneo'
import { ID } from '@id'

const traceId = '0af7651916cd43dd8448eb211c80319c'

type Sent = { url: string, headers: Headers, receiver: unknown }
type Kit = typeof import('@omneo/extension-kit/trace', { with: { 'resolution-mode': 'import' } })

// extension-kit is ESM only; a dynamic import keeps this file loadable as CommonJS.
let kit: Kit
beforeAll(async () => {
  kit = await import('@omneo/extension-kit/trace')
})

function recorder () {
  const sent: Sent[] = []
  const fetchImpl = function (this: unknown, ...[input, init]: Parameters<typeof fetch>) {
    const request = new Request(input, init)
    sent.push({ url: request.url, headers: request.headers, receiver: this })
    return Promise.resolve(new Response(JSON.stringify({ data: { token: 'id-token', exp: 1 } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }))
  } as unknown as typeof fetch
  return { sent, fetchImpl }
}

async function callEverySite (omneo: Omneo, id: ID) {
  await omneo.profiles.get('profile-id')
  await omneo.health()
  await id.auth.requestAuthToken({ id: '1' })
  await id.call({ method: 'GET', endpoint: '/profiles/me' })
}

const everySiteURLs = [
  'https://api.sandbox.getomneo.com/api/v3/profiles/profile-id',
  'https://api.sandbox.getomneo.com/api/health',
  'https://api.sandbox.getomneo.com/id/api/v1/auth/token',
  'https://api.sandbox.getomneo.com/id/api/v1/profiles/me'
]

// Every test runs against a recording global fetch, so a request that misses the option is
// recorded here instead of reaching the network.
let globalFetch: ReturnType<typeof recorder>
beforeEach(() => {
  globalFetch = recorder()
  vi.stubGlobal('fetch', globalFetch.fetchImpl)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('fetch option', () => {
  test('every Omneo and ID API request goes through the fetch option, called without a `this`', async () => {
    const { sent, fetchImpl } = recorder()

    await callEverySite(
      new Omneo({ tenant: 'sandbox', token: 'api-token', fetch: fetchImpl }),
      new ID({ tenant: 'sandbox', omneoAPIToken: 'api-token', fetch: fetchImpl })
    )

    expect(sent.map(({ url }) => url)).toEqual(everySiteURLs)
    expect(sent.map(({ receiver }) => receiver)).toEqual([undefined, undefined, undefined, undefined])
    expect(sent[3].headers.get('authorization')).toBe('Bearer id-token')
    expect(globalFetch.sent).toHaveLength(0)
  })

  test('without the option, every request uses the global fetch as it is when the request is sent', async () => {
    const omneo = new Omneo({ tenant: 'sandbox', token: 'api-token' })
    const id = new ID({ tenant: 'sandbox', omneoAPIToken: 'api-token' })

    await callEverySite(omneo, id)

    const { sent } = globalFetch
    expect(sent.map(({ url }) => url)).toEqual(everySiteURLs)
    expect(sent.map(({ receiver }) => receiver)).toEqual([undefined, undefined, undefined, undefined])
  })

  test('Omneo.call keeps the headers the caller set', async () => {
    const { sent, fetchImpl } = recorder()
    const client = new Omneo({ tenant: 'sandbox', token: 'api-token', fetch: fetchImpl })

    await client.call({ method: 'GET', endpoint: '/profiles', headers: { 'X-Custom': 'kept' } })

    expect(sent[0].headers.get('authorization')).toBe('Bearer api-token')
    expect(sent[0].headers.get('x-custom')).toBe('kept')
    expect(globalFetch.sent).toHaveLength(0)
  })

  test('createByDelegation sends /auth/delegate through the option and the delegation URL through the global fetch', async () => {
    const { sent, fetchImpl } = recorder()
    const client = new Omneo({ tenant: 'sandbox', token: 'api-token', fetch: fetchImpl })

    await client.profiles.createByDelegation({ first_name: 'test' }, { type: 'pos', url: 'https://delegate.example.com/profiles', enabled: true })

    expect(sent.map(({ url }) => url)).toEqual(['https://api.sandbox.getomneo.com/api/v3/auth/delegate'])
    expect(globalFetch.sent.map(({ url }) => url)).toEqual(['https://delegate.example.com/profiles'])
  })

  test("with extension-kit's traceFetch, SDK calls inside runWithTrace send the trace headers", async () => {
    const { sent, fetchImpl } = recorder()
    const omneoFetch = kit.traceFetch(fetchImpl)
    const omneo = new Omneo({ tenant: 'sandbox', token: 'api-token', fetch: omneoFetch })
    const id = new ID({ tenant: 'sandbox', omneoAPIToken: 'api-token', fetch: omneoFetch })

    await kit.runWithTrace(traceId, () => callEverySite(omneo, id))
    await omneo.call({ method: 'GET', endpoint: '/profiles' })

    expect(sent).toHaveLength(5)
    for (const { headers } of sent.slice(0, 4)) {
      expect(headers.get('x-trace-id')).toBe(traceId)
      expect(headers.get('traceparent')).toMatch(new RegExp(`^00-${traceId}-[0-9a-f]{16}-00$`))
      expect(headers.get('authorization')).toMatch(/^Bearer /)
    }
    // Outside a trace nothing is added.
    expect(sent[4].headers.get('x-trace-id')).toBeNull()
    expect(sent[4].headers.get('traceparent')).toBeNull()
    expect(globalFetch.sent).toHaveLength(0)
  })

  test('one shared client sends each concurrent request its own trace', async () => {
    const { sent, fetchImpl } = recorder()
    const omneo = new Omneo({ tenant: 'sandbox', token: 'api-token', fetch: kit.traceFetch(fetchImpl) })
    const ids = ['1111111111111111aaaaaaaaaaaaaaaa', '2222222222222222bbbbbbbbbbbbbbbb']

    await Promise.all(ids.map((id) => kit.runWithTrace(id, async () => {
      await Promise.resolve()
      return omneo.call({ method: 'GET', endpoint: `/profiles/${id}` })
    })))

    expect(sent).toHaveLength(2)
    for (const { url, headers } of sent) {
      expect(headers.get('x-trace-id')).toBe(url.split('/').pop())
    }
  })

  test('traceFetch keeps an X-Trace-ID the caller set on Omneo.call', async () => {
    const { sent, fetchImpl } = recorder()
    const omneo = new Omneo({ tenant: 'sandbox', token: 'api-token', fetch: kit.traceFetch(fetchImpl) })

    await kit.runWithTrace(traceId, () => omneo.call({ method: 'GET', endpoint: '/profiles', headers: { 'X-Trace-ID': 'abcdef0123456789' } }))

    expect(sent[0].headers.get('x-trace-id')).toBe('abcdef0123456789')
    expect(globalFetch.sent).toHaveLength(0)
  })
})
