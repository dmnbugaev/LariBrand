import { getPromoStatus, isPromoActive, PROMO_END, PROMO_START } from './promo'

describe('21–25 December 2026 promo availability', () => {
  it('is scheduled before 21 December in Saratov', () => {
    expect(getPromoStatus(new Date('2026-12-20T23:59:59.999+04:00'))).toBe('scheduled')
    expect(isPromoActive(new Date('2026-12-20T23:59:59.999+04:00'))).toBe(false)
  })

  it('starts exactly at the configured start', () => {
    expect(getPromoStatus(new Date(PROMO_START))).toBe('active')
  })

  it('is active through the end of 25 December in Saratov', () => {
    expect(isPromoActive(new Date('2026-12-25T23:59:59.999+04:00'))).toBe(true)
  })

  it('expires exactly at 26 December in Saratov', () => {
    expect(getPromoStatus(new Date(PROMO_END))).toBe('expired')
    expect(isPromoActive(new Date('2026-12-26T00:00:00.001+04:00'))).toBe(false)
  })
})
