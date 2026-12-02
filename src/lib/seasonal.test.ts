import {
  getSeasonalConfig,
  getNextSeasonTransition,
  isSeasonActive,
  SEASONAL_CONFIG,
} from './seasonal'

describe('seasonal theme period (1 Dec — 14 Jan, Europe/Moscow)', () => {
  it('is off on 30 November, 23:59 Moscow time', () => {
    expect(isSeasonActive(new Date('2026-11-30T23:59:59.999+03:00'))).toBe(false)
  })

  it('turns on exactly at 1 December, 00:00 Moscow time', () => {
    expect(isSeasonActive(new Date('2026-11-30T20:59:59.999Z'))).toBe(false)
    expect(isSeasonActive(new Date('2026-11-30T21:00:00.000Z'))).toBe(true)
    expect(isSeasonActive(new Date('2026-12-01T00:00:00.000+03:00'))).toBe(true)
  })

  it('stays on across the year boundary (31 December and 1 January)', () => {
    expect(isSeasonActive(new Date('2026-12-31T23:59:59.999+03:00'))).toBe(true)
    expect(isSeasonActive(new Date('2027-01-01T00:00:00.000+03:00'))).toBe(true)
    expect(isSeasonActive(new Date('2027-01-01T12:00:00.000+03:00'))).toBe(true)
  })

  it('is still on on 14 January, 23:59 Moscow time', () => {
    expect(isSeasonActive(new Date('2027-01-14T23:59:59.999+03:00'))).toBe(true)
  })

  it('turns off exactly at 15 January, 00:00 Moscow time', () => {
    expect(isSeasonActive(new Date('2027-01-14T20:59:59.999Z'))).toBe(true)
    expect(isSeasonActive(new Date('2027-01-14T21:00:00.000Z'))).toBe(false)
    expect(isSeasonActive(new Date('2027-01-15T00:00:00.001+03:00'))).toBe(false)
  })

  it('repeats every season without a hardcoded year', () => {
    expect(isSeasonActive(new Date('2027-12-01T00:00:00.000+03:00'))).toBe(true)
    expect(isSeasonActive(new Date('2028-01-14T23:59:59.999+03:00'))).toBe(true)
    expect(isSeasonActive(new Date('2028-01-15T00:00:00.000+03:00'))).toBe(false)
    expect(isSeasonActive(new Date('2027-07-15T12:00:00.000+03:00'))).toBe(false)
  })

  it('follows Moscow time regardless of the device timezone', () => {
    // 1 декабря 00:30 по Москве — в Нью-Йорке ещё 30 ноября.
    expect(isSeasonActive(new Date('2026-11-30T21:30:00.000Z'))).toBe(true)
    // 15 января 01:00 по Москве — в Нью-Йорке ещё 14 января.
    expect(isSeasonActive(new Date('2027-01-14T22:00:00.000Z'))).toBe(false)
  })

  it('honours forced on/off modes', () => {
    const forcedOff = { ...SEASONAL_CONFIG, mode: 'off' as const }
    const forcedOn = { ...SEASONAL_CONFIG, mode: 'on' as const }
    expect(isSeasonActive(new Date('2026-07-01T12:00:00.000Z'), forcedOff)).toBe(false)
    expect(isSeasonActive(new Date('2026-07-01T12:00:00.000Z'), forcedOn)).toBe(true)
    expect(isSeasonActive(new Date('2026-12-15T12:00:00.000Z'), forcedOff)).toBe(false)
    expect(isSeasonActive(new Date('2026-12-15T12:00:00.000Z'), forcedOn)).toBe(true)
  })
})

describe('next seasonal transition', () => {
  it('is null outside auto mode', () => {
    expect(getNextSeasonTransition(Date.now(), { ...SEASONAL_CONFIG, mode: 'on' })).toBeNull()
    expect(getNextSeasonTransition(Date.now(), { ...SEASONAL_CONFIG, mode: 'off' })).toBeNull()
  })

  it('points to 1 December, 00:00 Moscow before the season', () => {
    expect(getNextSeasonTransition(new Date('2026-11-20T12:00:00.000Z').getTime())).toBe(
      new Date('2026-11-30T21:00:00.000Z').getTime(),
    )
  })

  it('points to 15 January, 00:00 Moscow during the season', () => {
    expect(getNextSeasonTransition(new Date('2026-12-15T12:00:00.000Z').getTime())).toBe(
      new Date('2027-01-14T21:00:00.000Z').getTime(),
    )
  })

  it('wraps to the next 1 December after the season', () => {
    expect(getNextSeasonTransition(new Date('2027-01-20T12:00:00.000Z').getTime())).toBe(
      new Date('2027-11-30T21:00:00.000Z').getTime(),
    )
  })
})

describe('seasonal mode override (?seasonal=…)', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
  })

  it('defaults to the configured mode', () => {
    expect(getSeasonalConfig().mode).toBe('auto')
  })

  it('supports ?seasonal=on and ?seasonal=off for preview', () => {
    window.history.replaceState(null, '', '/?seasonal=on')
    expect(getSeasonalConfig().mode).toBe('on')
    window.history.replaceState(null, '', '/?seasonal=off')
    expect(getSeasonalConfig().mode).toBe('off')
    window.history.replaceState(null, '', '/?seasonal=auto')
    expect(getSeasonalConfig().mode).toBe('auto')
    window.history.replaceState(null, '', '/?seasonal=whatever')
    expect(getSeasonalConfig().mode).toBe('auto')
  })
})
