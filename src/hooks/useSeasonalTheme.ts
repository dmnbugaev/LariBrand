'use client'

import { useEffect, useState } from 'react'
import { getNextSeasonTransition, getSeasonalConfig, isSeasonActive } from '@/lib/seasonal'

/**
 * Включено ли сезонное (новогоднее) оформление.
 *
 * До гидратации и на сервере всегда false: сезонная разметка появляется после
 * монтирования и мягко проявляется, поэтому SSR-вывод совпадает с первым
 * клиентским рендером и не зависит от даты сборки.
 *
 * Состояние обновляется без перезагрузки: таймер до ближайшей границы сезона
 * (после срабатывания перевзводится) и повторная проверка при возврате во вкладку.
 */
export function useSeasonalTheme(): boolean {
  const [active, setActive] = useState(false)

  useEffect(() => {
    let timer: number | undefined

    const update = () => {
      const config = getSeasonalConfig()
      const next = isSeasonActive(new Date(), config)
      setActive((prev) => (prev === next ? prev : next))
      const boundary = getNextSeasonTransition(Date.now(), config)
      if (timer !== undefined) window.clearTimeout(timer)
      if (boundary !== null) {
        // setTimeout ограничен ~24,8 сут: если до границы дольше — update()
        // перезапустится по лимиту и перевзведёт таймер заново.
        timer = window.setTimeout(update, Math.min(boundary - Date.now() + 50, 2_147_483_647))
      }
    }

    const onVisibility = () => {
      if (!document.hidden) update()
    }

    update()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [])

  return active
}
