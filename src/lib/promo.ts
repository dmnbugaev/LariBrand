export const PROMO_START = '2026-12-01T00:00:00+04:00'
export const PROMO_END = '2027-01-01T00:00:00+04:00'
export const PROMO_PERIOD_LABEL = 'с 1 по 31 декабря включительно'
export const PROMO_DATES_LABEL = '1–31 декабря'
export const PROMO_DEADLINE_LABEL = 'до 31 декабря включительно'
export const PROMO_STORAGE_KEY = 'laribrand-promo-popup-december-2026-closed'

export const PROMO_HEADLINE = 'Выгода до 70% на холодную реконструкцию в декабре'
export const PROMO_BENEFIT_LABEL = 'шесть комбо по специальной цене'

export type PromoStatus = 'scheduled' | 'active' | 'expired'

export const PROMO_MEDIA = {
  campaignCover: '/promo/IMG_7429.JPG',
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
    id: 'absolute-happiness',
    title: 'Абсолютное счастье с визуальным завершением',
    subtitle: 'Комбо 3 в 1 · счастье для волос Lebel + визуальное завершение + ровный срез',
    description: 'Концептуальная программа восстановления и увлажнения волос на молекулярном уровне.',
    poster: '/promo/IMG_7412-poster.jpg',
    videos: ['/promo/IMG_7412.mp4'],
    duration: '≈ 2–2,5 часа',
    oldPrice: '9 700 ₽',
    price: '5 500 ₽',
    benefitLabel: 'выгода 4 200 ₽',
    benefits: [
      'Концептуальная программа восстановления и увлажнения на молекулярном уровне',
      'Уникальные технологии в уходе за кожей головы и волосами',
      'Убирает повреждённые и сухие кончики благодаря ровному срезу',
    ],
  },
  {
    id: 'nourishing-therapy',
    title: 'Питательная терапия с визуальным завершением',
    subtitle: 'Комбо 3 в 1 · пилинг + холодная реконструкция Donatti + визуальное завершение',
    description: 'Насыщает и укрепляет повреждённые участки по длине, возвращает полотну живой блеск.',
    poster: '/promo/IMG_7414-poster.jpg',
    videos: [],
    duration: '≈ 2–2,5 часа',
    oldPrice: '8 700 ₽',
    price: '4 900 ₽',
    benefitLabel: 'выгода 3 800 ₽',
    benefits: [
      'Насыщает и укрепляет повреждённые участки по длине',
      'Глубоко освежает и очищает кожу головы за счёт пилинга',
      'Возвращает полотну плотность, гладкость и живой блеск',
      'Снижает риск обламывания концов и длины',
    ],
  },
  {
    id: 'deep-recovery',
    title: 'Терапия глубокого восстановления',
    subtitle: 'Комбо 3 в 1 · пилинг + холодная реконструкция Dr. Sorbie + визуальное завершение',
    description: 'Глубокое восстановление и питание повреждённой структуры волос.',
    poster: '/promo/IMG_7416-poster.jpg',
    videos: [],
    duration: '≈ 2–2,5 часа',
    oldPrice: '9 700 ₽',
    price: '5 500 ₽',
    benefitLabel: 'выгода 4 200 ₽',
    benefits: [
      'Глубокое восстановление и питание повреждённой структуры',
      'Очищение кожи головы благодаря пилингу',
      'Придаёт волосам здоровый и ухоженный вид',
      'Защита от ломкости',
    ],
  },
  {
    id: 'cold-reconstruction-nadat',
    title: 'Холодная реконструкция НАДАТ',
    subtitle: 'Холодная реконструкция · интенсивное восстановление волос',
    description: 'Интенсивно питает, восстанавливает и делает волосы мягкими и послушными.',
    poster: '/promo/IMG_7418-poster.jpg',
    videos: [],
    duration: '≈ 2 часа',
    oldPrice: '5 300 ₽',
    price: '3 500 ₽',
    benefitLabel: 'выгода 1 800 ₽',
    benefits: [
      'Интенсивно питает и восстанавливает',
      'Делает волосы более мягкими, послушными и эластичными',
      'Помогает снизить ломкость и сохранить качество волос',
    ],
  },
  {
    id: 'shape-refresh',
    title: 'Обновление формы',
    subtitle: 'Комбо 3 в 1 · пилинг + spa-уход + стрижка',
    description: 'Обновить длину, освежить форму и позаботиться о коже головы за один визит.',
    poster: '/promo/IMG_7421-poster.jpg',
    videos: ['/promo/IMG_7421.mp4'],
    duration: '≈ 1,5–2 часа',
    oldPrice: '5 900 ₽',
    price: 'от 2 500 ₽',
    benefitLabel: 'выгода до 3 400 ₽',
    benefits: [
      'Цена зависит от уровня мастера: ТОП-мастер — 3 500 ₽, мастер — 2 500 ₽',
      'Избавляет от секущихся и истончённых кончиков',
      'Возвращает стрижке чёткую и аккуратную форму (любая стрижка, кроме коротких; каре — можно)',
      'Напитывает волосы по всей длине и глубоко очищает кожу головы для лучшего роста',
    ],
  },
  {
    id: 'reconstruction-shine',
    title: 'Реконструкция и блеск',
    subtitle: 'Комбо 3 в 1 · пилинг + холодная реконструкция + ботокс в тёплой технике',
    description: 'Гладкость, зеркальный блеск и прикорневой объём — декабрьское предложение.',
    poster: '/promo/IMG_7423-poster.jpg',
    videos: [],
    duration: '≈ 3–3,5 часа',
    oldPrice: '8 900 ₽',
    price: '5 500 ₽',
    benefitLabel: 'выгода 3 400 ₽',
    benefits: [
      'Убирает пух и нежелательную волну',
      'Создаёт глянцевый «зеркальный» блеск',
      'Пилинг обеспечивает прикорневой объём',
      'SPA-уход защищает структуру волос от пересушивания',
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
