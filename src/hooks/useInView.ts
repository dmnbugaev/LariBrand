'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Возвращает ref и флаг появления элемента рядом с областью просмотра.
 * Тяжёлые сторонние виджеты (iframe Яндекс Карт и т.п.) рендерим только
 * когда элемент реально приближается к окну — иначе браузер начинает
 * качать их сразу, конкурируя с первым экраном.
 */
export const useInView = <T extends HTMLElement>(rootMargin = '400px'): [React.RefObject<T | null>, boolean] => {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      // нет поддержки наблюдателя — грузим сразу, как раньше
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, inView]
}
