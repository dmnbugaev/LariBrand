'use client'

import { useEffect } from 'react'
import { useSeasonalTheme } from '@/hooks/useSeasonalTheme'
import Snowfall from './Snowfall'

/**
 * Сезонное (новогоднее) оформление сайта — только снег.
 *
 * Единая точка включения: смонтирован в корневой layout, условие сезона берёт
 * из useSeasonalTheme (одна проверка на весь проект). Вне сезона не рендерит
 * ничего; при отключении снега его анимация и обработчики снимаются.
 *
 * Слой: pointer-events-none, aria-hidden, z-[95] — ниже шапки (z-[100]),
 * мобильного меню (z-[150]) и попапа акции (z-[1100]).
 */
export default function SeasonalDecor() {
  const active = useSeasonalTheme()

  // Общий атрибут темы: на [data-seasonal="on"] при необходимости может
  // опираться любой CSS проекта.
  useEffect(() => {
    if (active) document.documentElement.setAttribute('data-seasonal', 'on')
    else document.documentElement.removeAttribute('data-seasonal')
    return () => document.documentElement.removeAttribute('data-seasonal')
  }, [active])

  if (!active) return null

  return (
    <div aria-hidden="true" className="seasonal-fade-in pointer-events-none fixed inset-0 z-[95]">
      <Snowfall />
    </div>
  )
}
