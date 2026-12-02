// Сезонное (новогоднее) оформление: единый конфиг и единственная проверка периода.
//
// Сезон активен с 1 декабря 00:00 включительно до 15 января 00:00 (не включая),
// то есть 14 января — последний праздничный день. Все проверки даты выполняются
// по Europe/Moscow независимо от часового пояса устройства; год не захардкожен.

export type SeasonalMode = 'auto' | 'on' | 'off'

export const SEASONAL_CONFIG = {
  /** auto — по календарю; on — включить принудительно (предпросмотр); off — выключить принудительно. */
  mode: 'auto' as SeasonalMode,
  /** Часовой пояс сезонных границ. */
  timeZone: 'Europe/Moscow',
  /** Начало сезона: 1 декабря. */
  startMonth: 12,
  startDay: 1,
  /** Конец сезона (исключительно): 15 января. */
  endMonth: 1,
  endDay: 15,
} as const

export type SeasonalConfig = typeof SEASONAL_CONFIG

export interface ZonedDateParts {
  year: number
  month: number
  day: number
}

const partsFormatters = new Map<string, Intl.DateTimeFormat>()

function getPartsFormatter(timeZone: string): Intl.DateTimeFormat {
  let formatter = partsFormatters.get(timeZone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    partsFormatters.set(timeZone, formatter)
  }
  return formatter
}

/** Календарная дата момента date в зоне timeZone. */
export function getZonedDateParts(date: Date, timeZone: string): ZonedDateParts {
  const parts = getPartsFormatter(timeZone).formatToParts(date)
  const value = (type: Intl.DateTimeFormatPart['type']) =>
    Number(parts.find((part) => part.type === type)?.value)
  return { year: value('year'), month: value('month'), day: value('day') }
}

/** Смещение зоны (мс) в момент date: локальное время минус UTC. */
function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const parts = formatter.formatToParts(date)
  const value = (type: Intl.DateTimeFormatPart['type']) =>
    Number(parts.find((part) => part.type === type)?.value)
  const asUtc = Date.UTC(
    value('year'),
    value('month') - 1,
    value('day'),
    value('hour'),
    value('minute'),
    value('second'),
  )
  return asUtc - date.getTime()
}

/** Момент полуночи 00:00 заданной календарной даты в зоне timeZone. */
function zonedMidnightMs(year: number, month: number, day: number, timeZone: string): number {
  const utcMidnight = Date.UTC(year, month - 1, day)
  // Первое приближение — по смещению зоны в полдень этого локального дня…
  let candidate = utcMidnight - getTimeZoneOffsetMs(new Date(utcMidnight + 12 * 3_600_000), timeZone)
  // …и уточнение по смещению в самой точке (важно для зон с переводом часов у полуночи).
  candidate = utcMidnight - getTimeZoneOffsetMs(new Date(candidate), timeZone)
  return candidate
}

/**
 * Активно ли сезонное оформление в момент now.
 * Единственное место, где решается «сезон/не сезон» — компоненты используют хук.
 */
export function isSeasonActive(
  now: Date | number = new Date(),
  config: SeasonalConfig = SEASONAL_CONFIG,
): boolean {
  if (config.mode === 'on') return true
  if (config.mode === 'off') return false
  const date = typeof now === 'number' ? new Date(now) : now
  const { month, day } = getZonedDateParts(date, config.timeZone)
  if (month === config.startMonth) return day >= config.startDay
  if (month === config.endMonth) return day < config.endDay
  return false
}

/**
 * Ближайшая граница сезона (1 декабря или 15 января, 00:00 по timeZone) после now.
 * Вне auto-режима границы не нужны — возвращает null.
 */
export function getNextSeasonTransition(
  now: number = Date.now(),
  config: SeasonalConfig = SEASONAL_CONFIG,
): number | null {
  if (config.mode !== 'auto') return null
  const { year } = getZonedDateParts(new Date(now), config.timeZone)
  const boundaries: number[] = []
  for (let y = year - 1; y <= year + 1; y += 1) {
    boundaries.push(zonedMidnightMs(y, config.startMonth, config.startDay, config.timeZone))
    boundaries.push(zonedMidnightMs(y, config.endMonth, config.endDay, config.timeZone))
  }
  const upcoming = boundaries.filter((ms) => ms > now)
  return upcoming.length > 0 ? Math.min(...upcoming) : null
}

/** Режим из URL (?seasonal=on|off|auto) для предпросмотра в любое время года; иначе — из конфига. */
export function resolveSeasonalMode(): SeasonalMode {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('seasonal')
    if (param === 'on' || param === 'off' || param === 'auto') return param
  }
  return SEASONAL_CONFIG.mode
}

/** Конфиг с учётом URL-переопределения режима. */
export function getSeasonalConfig(): SeasonalConfig {
  const mode = resolveSeasonalMode()
  return mode === SEASONAL_CONFIG.mode ? SEASONAL_CONFIG : { ...SEASONAL_CONFIG, mode }
}
