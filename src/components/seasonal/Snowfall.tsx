'use client'

import { useEffect, useRef } from 'react'

interface Snowflake {
  x: number
  y: number
  size: number
  speed: number
  sway: number
  phase: number
  angle: number
  spin: number
  alpha: number
  sprite: number
}

// Мягкий серо-голубой: заметен и на белом фоне сайта, и на бежевом футере.
const FLAKE_COLOR = '150, 170, 188'
const SPRITES = [1, 2, 3, 4, 5, 6].map((n) => `/seasonal/snow/snow-${n}.png`)
const MAX_FLAKES = 44
const MAX_DPR = 2

/**
 * Лёгкий снег на canvas со спрайтами-снежинками из архива заказчика
 * (public/seasonal/snow, все 6). Спрайты заранее перекрашиваются в один
 * тон через offscreen-canvas (source-in), чтобы быть заметными на белом.
 * Снег деликатный: мало, мелко, медленно, полупрозрачно.
 * rAF останавливается у скрытой вкладки; при prefers-reduced-motion снег
 * не рисуется вовсе.
 */
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let tinted: HTMLCanvasElement[] = []
    let flakes: Snowflake[] = []
    let raf = 0
    let lastTime = 0
    let width = 0
    let height = 0
    let disposed = false

    // Загрузка спрайтов и перекраска в FLAKE_COLOR с сохранением альфы
    const loadSprites = Promise.all(
      SPRITES.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image()
            img.onload = () => {
              const off = document.createElement('canvas')
              off.width = img.naturalWidth
              off.height = img.naturalHeight
              const octx = off.getContext('2d')
              if (octx) {
                octx.drawImage(img, 0, 0)
                octx.globalCompositeOperation = 'source-in'
                octx.fillStyle = `rgb(${FLAKE_COLOR})`
                octx.fillRect(0, 0, off.width, off.height)
              }
              tinted.push(off)
              resolve()
            }
            img.onerror = () => resolve()
            img.src = src
          }),
      ),
    )

    const spawnFlake = (startAnywhere: boolean): Snowflake => {
      const size = 10 + Math.random() * 12
      return {
        x: Math.random() * width,
        y: startAnywhere ? Math.random() * height : -size,
        size,
        speed: 14 + Math.random() * 16,
        sway: 8 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.4,
        alpha: 0.3 + Math.random() * 0.3,
        sprite: tinted.length > 0 ? Math.floor(Math.random() * tinted.length) : 0,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(width / 30, MAX_FLAKES))
      flakes = Array.from({ length: count }, () => spawnFlake(true))
    }

    const draw = (time: number) => {
      // dt ограничен, чтобы после сна устройства снежинки не «прыгали» кадром.
      const dt = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      ctx.clearRect(0, 0, width, height)
      for (const flake of flakes) {
        flake.y += flake.speed * dt
        flake.x += Math.sin(flake.phase + (flake.y / height) * Math.PI * 2) * flake.sway * dt
        flake.angle += flake.spin * dt
        if (flake.y - flake.size > height) Object.assign(flake, spawnFlake(false))
        if (flake.x < -40) flake.x += width + 80
        if (flake.x > width + 40) flake.x -= width + 80
        const sprite = tinted[flake.sprite % tinted.length]
        if (!sprite) continue
        const half = flake.size / 2
        ctx.globalAlpha = flake.alpha
        ctx.save()
        ctx.translate(flake.x, flake.y)
        ctx.rotate(flake.angle)
        ctx.drawImage(sprite, -half, -half, flake.size, flake.size)
        ctx.restore()
      }
      ctx.globalAlpha = 1
      raf = window.requestAnimationFrame(draw)
    }

    const start = () => {
      if (raf === 0 && !reducedMotion.matches && tinted.length > 0) {
        lastTime = window.performance.now()
        raf = window.requestAnimationFrame(draw)
      }
    }
    const stop = () => {
      if (raf !== 0) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onReducedChange = () => {
      if (reducedMotion.matches) {
        stop()
        ctx.clearRect(0, 0, width, height)
      } else {
        start()
      }
    }

    resize()
    // Анимация стартует после загрузки спрайтов (или сразу, если они уже в кеше).
    void loadSprites.then(() => {
      if (!disposed) start()
    })
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    reducedMotion.addEventListener('change', onReducedChange)

    return () => {
      disposed = true
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      reducedMotion.removeEventListener('change', onReducedChange)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
