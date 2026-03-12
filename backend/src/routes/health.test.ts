// test/health.test.ts
import { describe, it, expect } from 'vitest'
import { build } from '#/app';

describe('health route', () => {
  it('returns ok', async () => {
    const app = build()

    const res = await app.inject({
      method: 'GET',
      url: '/health'
    })

    expect(res.statusCode).toBe(200)
    expect(res.json()).toEqual({ ok: true })
  })
})