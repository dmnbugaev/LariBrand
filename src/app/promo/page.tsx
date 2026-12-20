import type { Metadata } from 'next'
import Image from 'next/image'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PromoCampaignAvailability from '@/components/PromoCampaignAvailability'
import PromoCountdown from '@/components/PromoCountdown'
import PromoOfferMedia from '@/components/PromoOfferMedia'
import BookingButton from '@/components/analytics/BookingButton'
import content from '../../../content/content.json'
import { sanitizeHref } from '@/lib/security'
import {
  getPromoStatus,
  PROMO_DATES_LABEL,
  PROMO_DEADLINE_LABEL,
  PROMO_END,
  PROMO_HEADLINE,
  PROMO_MEDIA,
  PROMO_OFFERS,
  PROMO_OFFERS_COUNT,
  PROMO_PERIOD_LABEL,
} from '@/lib/promo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Акция ${PROMO_DATES_LABEL} | LariBrand`,
  description: `Предложение недели в LariBrand ${PROMO_PERIOD_LABEL}: кератин/ботокс + spa-уход, безопасное выпрямление, женская стрижка с укладкой на Dyson в подарок. Специальные цены для категории «мастер».`,
  alternates: { canonical: 'https://laribrand.ru/promo' },
  openGraph: {
    title: `Специальное предложение ${PROMO_DATES_LABEL} | LariBrand`,
    description: 'Три предложения недели для волос с выгодой до 3 000 ₽. Выберите своё в LariBrand.',
    images: [{ url: PROMO_MEDIA.campaignCover, width: 1080, height: 1920 }],
  },
}

const bookingHref = sanitizeHref(content.sing_up_link)
const pinkButton = 'inline-flex min-h-14 items-center justify-center rounded-full bg-white px-8 py-3 text-center font-forum text-[18px] text-[#C40E68] no-underline transition hover:bg-[#FFE9F4] focus-visible:outline-[#FFF6EC] max-[480px]:w-full'
const plumButton = 'inline-flex min-h-14 items-center justify-center rounded-full bg-[#2E1B26] px-8 py-3 text-center font-forum text-[18px] text-[#FFF9ED] no-underline transition hover:bg-[#4A2E42] focus-visible:outline-[#E5137D] max-[480px]:w-full'

function InactivePromo({ scheduled = false }: { scheduled?: boolean }) {
  return (
    <main className="relative flex min-h-[calc(100dvh-80px)] items-center bg-[#FDF8EC] px-5 pb-20 pt-[150px] text-[#2B1622]">
      <div className="mx-auto grid w-full max-w-[1050px] items-center gap-10 overflow-hidden rounded-[28px] bg-[#FBE4F0] p-6 shadow-[0_30px_80px_rgba(43,22,34,.12)] md:grid-cols-2 md:p-10">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[.28em] text-[#B04A7C]">LariBrand · {PROMO_DATES_LABEL}</p>
          <h1 className="mb-5 font-forum text-[clamp(38px,5vw,68px)] leading-[1.02]">
            {scheduled ? 'Скоро особенное предложение' : 'Акция завершена'}
          </h1>
          <p className="max-w-[490px] text-lg leading-relaxed text-[#6B4455]">
            {scheduled
              ? `Три предложения недели для ваших волос будут доступны ${PROMO_PERIOD_LABEL} по саратовскому времени.`
              : 'Спасибо, что провели эти дни с LariBrand. Будем рады видеть вас снова.'}
          </p>
        </div>
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[20px]">
          <Image src={PROMO_MEDIA.campaignCover} alt={`Обложка акции LariBrand ${PROMO_DATES_LABEL}`} fill priority sizes="(max-width: 768px) 80vw, 340px" className="object-cover" />
        </div>
      </div>
    </main>
  )
}

function ActivePromo() {
  return (
    <main className="overflow-hidden bg-[#FDF8EC] pt-[80px] text-[#2B1622]">
      <section className="relative bg-[linear-gradient(135deg,#F0167F_0%,#E5137D_38%,#B80D62_100%)] px-5 py-14 text-[#FFF6EC] md:py-20" aria-labelledby="promo-title">
        <div className="pointer-events-none absolute -left-28 -top-28 h-96 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 right-[-90px] h-[420px] w-[420px] rounded-full bg-[#FF7FB9]/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="promo-fade-1 relative">
            <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-[12px] uppercase tracking-[.22em]">
              <span className="h-2 w-2 rounded-full bg-[#FFD84D]" />
              LariBrand · предложение недели
            </p>
            <h1 id="promo-title" className="mb-7 max-w-[660px] font-forum text-[clamp(46px,6vw,88px)] leading-[.98] tracking-[-.03em]">
              {PROMO_HEADLINE}
            </h1>
            <p className="mb-8 max-w-[560px] text-[clamp(17px,2vw,21px)] leading-[1.55] text-white/85">
              Три предложения для волос по специальной цене: кератин/ботокс со&nbsp;spa-уходом, безопасное выпрямление и женская стрижка с&nbsp;укладкой на&nbsp;Dyson в&nbsp;подарок. Цены — для категории «мастер».
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <BookingButton href={bookingHref} placement="promo" className={pinkButton}>Записаться</BookingButton>
              <a href="#offers" className="inline-flex min-h-14 items-center border-b border-white/60 px-1 text-[17px] text-[#FFF6EC] no-underline transition hover:text-[#FFD84D]">Смотреть предложения ↗</a>
            </div>
            <div className="max-w-[510px]"><PromoCountdown deadline={PROMO_END} deadlineLabel={PROMO_DEADLINE_LABEL} /></div>
          </div>
          <div className="promo-fade-2 relative mx-auto w-full max-w-[420px]">
            <div className="absolute -inset-4 rotate-[3deg] rounded-[26px] border border-white/30" aria-hidden="true" />
            <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-[#F8F2E2] shadow-[0_40px_90px_rgba(43,22,34,.35)]">
              <Image src={PROMO_MEDIA.campaignCover} alt={`Специальное предложение LariBrand ${PROMO_DATES_LABEL}`} fill priority sizes="(max-width: 1024px) 85vw, 440px" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="offers" className="relative px-5 py-16 md:py-24" aria-labelledby="offers-title">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-12 flex flex-col gap-5 border-b border-[#E5137D]/25 pb-8 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[12px] uppercase tracking-[.28em] text-[#B04A7C]">Выберите своё</p>
              <h2 id="offers-title" className="font-forum text-[clamp(40px,5vw,68px)] leading-none">Три повода сиять</h2>
            </div>
            <p className="max-w-[330px] text-[16px] leading-relaxed text-[#6B4455]">Каждое предложение — маленькое событие для ваших волос. Действует для категории «мастер».</p>
          </div>

          <div className="grid gap-8 md:gap-12">
            {PROMO_OFFERS.map((offer, index) => (
              <article key={offer.id} className="grid overflow-hidden rounded-[30px] bg-[#FFFDF7] shadow-[0_22px_65px_rgba(43,22,34,.10)] md:grid-cols-[minmax(280px,.85fr)_minmax(0,1.15fr)]" aria-labelledby={`offer-${offer.id}`}>
                <div className={`relative flex items-center justify-center bg-[#FBE4F0] p-4 sm:p-7 ${index % 2 ? 'md:order-2' : ''}`}>
                  <div className="w-full max-w-[380px] overflow-hidden rounded-[14px]"><PromoOfferMedia offer={offer} sizes="(max-width: 768px) 90vw, 380px" /></div>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
                  <p className="mb-5 text-[12px] uppercase tracking-[.25em] text-[#B04A7C]">Предложение {String(index + 1).padStart(2, '0')} / {String(PROMO_OFFERS_COUNT).padStart(2, '0')}</p>
                  <h3 id={`offer-${offer.id}`} className="mb-4 font-forum text-[clamp(32px,3.4vw,50px)] leading-[1.05]">{offer.title}</h3>
                  <p className="mb-5 text-[17px] leading-snug text-[#B04A7C]">{offer.subtitle}</p>
                  <p className="mb-6 max-w-[530px] text-[16px] leading-relaxed text-[#5F414F]">{offer.description}</p>
                  <ul className="mb-7 grid gap-2.5 text-[15px] leading-snug text-[#3F2733]">
                    {offer.benefits.map((benefit) => <li key={benefit} className="flex gap-3"><span className="text-[#E5137D]" aria-hidden="true">✦</span>{benefit}</li>)}
                  </ul>
                  <p className="mb-5 text-sm text-[#856071]">Время процедуры: {offer.duration}</p>
                  <div className="flex flex-wrap items-end gap-x-5 gap-y-2 border-t border-[#E5137D]/25 pt-5">
                    <span className="font-forum text-[clamp(40px,4vw,56px)] leading-none text-[#6F8F1A]">{offer.price}</span>
                    <span className="pb-1 text-[19px] text-[#A88996] line-through decoration-[#E5137D]/60 decoration-2">{offer.oldPrice}</span>
                  </div>
                  <p className="mb-7 mt-2 text-[13px] uppercase tracking-[.16em] text-[#6F8F1A]">{offer.benefitLabel}</p>
                  <BookingButton href={bookingHref} placement="promo" className={`${plumButton} self-start`}>Записаться на процедуру</BookingButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-[linear-gradient(135deg,#F0167F_0%,#E5137D_38%,#B80D62_100%)] px-5 py-16 text-[#FFF6EC] md:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-[900px] text-center">
          <p className="mb-4 text-[12px] uppercase tracking-[.28em] text-white/70">LariBrand · дом эстетики волос</p>
          <h2 className="mb-6 font-forum text-[clamp(38px,5vw,64px)] leading-[1.06]">Подарите волосам время для себя</h2>
          <p className="mx-auto mb-8 max-w-[680px] text-[17px] leading-relaxed text-white/85">Предложение действует {PROMO_PERIOD_LABEL} для категории «мастер». Администратор поможет выбрать процедуру и удобное время. Итоговую стоимость уточним на консультации.</p>
          <BookingButton href={bookingHref} placement="promo" className={pinkButton}>Выбрать время</BookingButton>
        </div>
      </section>
    </main>
  )
}

export default function PromoPage() {
  const status = getPromoStatus()
  return (
    <>
      <Header />
      {status === 'active' ? (
        <PromoCampaignAvailability expired={<InactivePromo />}><ActivePromo /></PromoCampaignAvailability>
      ) : <InactivePromo scheduled={status === 'scheduled'} />}
      <Footer />
    </>
  )
}
