export const PROMO_START = '2026-12-21T00:00:00+04:00'
export const PROMO_END = '2026-12-26T00:00:00+04:00'
export const PROMO_PERIOD_LABEL = 'с 21 по 25 декабря включительно'
export const PROMO_DATES_LABEL = '21–25 декабря'
export const PROMO_DEADLINE_LABEL = 'до 25 декабря включительно'
export const PROMO_STORAGE_KEY = 'laribrand-promo-popup-21-25-dec-2026-closed'

export const PROMO_HEADLINE = 'Предложение недели: выгода до 3\u00A0000\u00A0₽'
export const PROMO_BENEFIT_LABEL = 'три предложения по специальной цене'

export type PromoStatus = 'scheduled' | 'active' | 'expired'

export const PROMO_MEDIA = {
  campaignCover: '/promo/IMG_9719.JPG',
} as const

export type PromoOffer = {
  id: string
  title: string
  subtitle: string
  description: string
  poster: string
  videos: readonly string[]
  duration: string
  oldPrice: string
  price: string
  benefitLabel: string
  benefits: readonly string[]
}

export const PROMO_OFFERS = [
  {
    id: 'keratin-botox-spa',
    title: 'Кератин/Ботокс + Spa-уход',
    subtitle: '2 услуги в одном визите · кератин или ботокс и spa-уход',
    description: 'Для тех, кто хочет встретить Новый год с гладкими, шелковистыми, прямыми, послушными волосами!',
    poster: '/promo/IMG_9724-poster.jpg',
    videos: ['/promo/IMG_9724.mp4'],
    duration: '≈ 2–3 часа',
    oldPrice: '7 500 ₽',
    price: '4 500 ₽',
    benefitLabel: 'выгода 3 000 ₽',
    benefits: [
      'Кератин или ботокс и spa-уход — две услуги в одном визите',
      'Гладкие, шелковистые и послушные волосы к новогодним праздникам',
      'Предложение действует для категории «мастер»',
    ],
  },
  {
    id: 'safe-smoothing',
    title: 'Безопасное выпрямление',
    subtitle: 'Гладкие, прямые и послушные волосы без пуха и нежелательной волны',
    description: 'Ровные шелковистые полотна к праздникам — выпрямление с заботой о структуре волос.',
    poster: '/promo/IMG_9724-poster.jpg',
    videos: ['/promo/IMG_9724.mp4'],
    duration: '≈ 2–3 часа',
    oldPrice: '9 400 ₽',
    price: '7 500 ₽',
    benefitLabel: 'выгода 1 900 ₽',
    benefits: [
      'Безопасная технология выпрямления',
      'Полотно становится гладким, блестящим и послушным',
      'Предложение действует для категории «мастер»',
    ],
  },
  {
    id: 'haircut-dyson',
    title: 'Женская стрижка (укладка на Dyson в подарок)',
    subtitle: 'Для тех, кто хочет войти в Новый год с обновлённой формой!',
    description: 'Обновите форму и получите укладку на Dyson в подарок — стрижка и стайлинг в одном визите.',
    poster: '/promo/IMG_9718-poster.jpg',
    videos: [],
    duration: '≈ 1,5–2 часа',
    oldPrice: '2 700 ₽',
    price: '1 500 ₽',
    benefitLabel: 'выгода 1 200 ₽',
    benefits: [
      'Женская стрижка с обновлением формы',
      'Укладка на Dyson — в подарок',
      'Предложение действует для категории «мастер»',
    ],
  },
] as const satisfies readonly PromoOffer[]

export const PROMO_OFFERS_COUNT = PROMO_OFFERS.length

export const PROMO_MIN_PRICE_LABEL = `${Math.min(
  ...PROMO_OFFERS.map((offer) => Number(offer.price.replace(/\D/g, ''))),
)
  .toString()
  .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`

export function getPromoStatus(now: number | Date = Date.now()): PromoStatus {
  const timestamp = now instanceof Date ? now.getTime() : now
  if (timestamp < new Date(PROMO_START).getTime()) return 'scheduled'
  if (timestamp >= new Date(PROMO_END).getTime()) return 'expired'
  return 'active'
}

export function isPromoActive(now: number | Date = Date.now()) {
  return getPromoStatus(now) === 'active'
}
