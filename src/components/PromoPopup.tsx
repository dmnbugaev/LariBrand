'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import content from '../../content/content.json'
import {
  isPromoActive,
  PROMO_DATES_LABEL,
  PROMO_DEADLINE_LABEL,
  PROMO_END,
  PROMO_HEADLINE,
  PROMO_MEDIA,
  PROMO_MIN_PRICE_LABEL,
  PROMO_OFFERS_COUNT,
  PROMO_STORAGE_KEY,
} from '@/lib/promo'
import { sanitizeHref } from '@/lib/security'
import BookingButton from './analytics/BookingButton'

const buttonBase = 'flex min-h-[50px] items-center justify-center rounded-full px-6 py-3 text-center text-[16px] no-underline transition focus-visible:outline-[#E5137D]'

export default function PromoPopup() {
  const pathname = usePathname()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const [rendered, setRendered] = useState(false)
  const [visible, setVisible] = useState(false)

  const close = useCallback(() => {
    window.sessionStorage.setItem(PROMO_STORAGE_KEY, '1')
    setVisible(false)
    window.setTimeout(() => setRendered(false), 260)
  }, [])

  useEffect(() => {
    if (pathname !== '/' || !isPromoActive() || window.sessionStorage.getItem(PROMO_STORAGE_KEY) === '1') return

    const openTimer = window.setTimeout(() => {
      if (!isPromoActive()) return
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      setRendered(true)
    }, 900)
    const expiryTimer = window.setTimeout(() => {
      setVisible(false)
      setRendered(false)
    }, Math.min(Math.max(0, new Date(PROMO_END).getTime() - Date.now()) + 50, 2_147_483_647))

    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(expiryTimer)
      setRendered(false)
      setVisible(false)
    }
  }, [pathname])

  useEffect(() => {
    if (!rendered) return
    const revealTimer = window.setTimeout(() => setVisible(true), 30)
    return () => window.clearTimeout(revealTimer)
  }, [rendered])

  useEffect(() => {
    if (!rendered) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]'))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [close, rendered])

  if (!rendered) return null

  return (
    <div
      className={`fixed inset-0 z-[1100] flex items-center justify-center bg-[#2B0A1C]/72 p-3 backdrop-blur-[7px] transition-opacity duration-300 sm:p-6 ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      onClick={close}
      aria-hidden={!visible}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-popup-title"
        aria-describedby="promo-popup-description"
        onClick={(event) => event.stopPropagation()}
        className={`relative grid max-h-[calc(100dvh-24px)] w-full max-w-[880px] overflow-hidden rounded-[26px] bg-[#FDF8EC] text-[#2B1622] shadow-[0_34px_100px_rgba(43,10,28,.5)] transition duration-300 md:grid-cols-[.8fr_1.2fr] ${visible ? 'translate-y-0 scale-100' : 'translate-y-4 scale-[.97]'}`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Закрыть окно акции"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#2B1622]/15 bg-white text-[#2B1622] shadow-sm transition hover:bg-[#FBE4F0] sm:right-5 sm:top-5"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>

        <div className="relative hidden items-center justify-center bg-[linear-gradient(150deg,#F0167F_0%,#E5137D_45%,#B80D62_100%)] p-6 md:flex">
          <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[14px] shadow-[0_22px_55px_rgba(43,10,28,.4)]">
            <Image src={PROMO_MEDIA.campaignCover} alt={`Обложка акции LariBrand ${PROMO_DATES_LABEL}`} fill priority sizes="340px" className="object-cover" />
          </div>
        </div>

        <div className="max-h-[calc(100dvh-24px)] overflow-y-auto p-5 pt-0 sm:p-9 sm:pt-0 md:p-10 md:pt-12">
          <div className="relative -mx-5 mb-4 h-[132px] overflow-hidden bg-[#E5137D] sm:-mx-9 md:hidden">
            <Image src={PROMO_MEDIA.campaignCover} alt="" fill priority sizes="(max-width: 768px) 100vw, 470px" className="object-cover object-[center_16%]" />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FDF8EC] to-transparent" />
          </div>
          <p className="mb-3 text-[11px] uppercase tracking-[.25em] text-[#B04A7C] sm:mb-4">Ваше приглашение · {PROMO_DATES_LABEL}</p>
          <h2 id="promo-popup-title" className="mb-3 max-w-[430px] font-forum text-[clamp(32px,4vw,50px)] leading-[1.04] sm:mb-4">{PROMO_HEADLINE}</h2>
          <p id="promo-popup-description" className="mb-5 max-w-[430px] text-[17px] leading-relaxed text-[#5F414F] sm:mb-6">
            Три предложения недели для волос по специальной цене: кератин/ботокс со&nbsp;spa-уходом, безопасное выпрямление и женская стрижка с&nbsp;укладкой на&nbsp;Dyson в&nbsp;подарок. Для категории «мастер».
          </p>
          <div className="mb-5 grid grid-cols-2 gap-3 border-y border-[#E5137D]/25 py-4 sm:mb-6 sm:py-5">
            <div><span className="block font-forum text-[30px] leading-none text-[#E5137D]">{PROMO_OFFERS_COUNT}</span><span className="text-[13px] text-[#6B4455]">предложения на выбор</span></div>
            <div><span className="block font-forum text-[30px] leading-none text-[#6F8F1A]">{PROMO_MIN_PRICE_LABEL}</span><span className="text-[13px] text-[#6B4455]">цены от</span></div>
          </div>
          <p className="mb-5 text-[13px] uppercase tracking-[.14em] text-[#B04A7C] sm:mb-6">Только {PROMO_DEADLINE_LABEL}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/promo" onClick={close} className={`${buttonBase} border border-[#2B1622]/30 text-[#2B1622] hover:bg-white`}>Смотреть акцию</Link>
            <BookingButton href={sanitizeHref(content.sing_up_link)} placement="promo_popup" onClick={close} className={`${buttonBase} bg-[#E5137D] text-[#FFF6EC] hover:bg-[#C40E68]`}>Записаться</BookingButton>
          </div>
        </div>
      </div>
    </div>
  )
}
