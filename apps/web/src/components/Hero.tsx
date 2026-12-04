import { useEffect, useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { site } from '../data/site'
import { PinkButton } from './ui'

export default function Hero() {
  const { title, accent, description, benefits, primaryCta, secondaryCta, imageAlt } = site.hero
  const heroImages = ['/images/salle1.jpg', '/images/salle2.jpg', '/images/salle3.jpg', '/images/salle4.jpg', '/images/salle5.jpg']
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentImage((index) => (index + 1) % heroImages.length)
    }, 4000)

    return () => window.clearInterval(intervalId)
  }, [heroImages.length])

  const previousImage = () => {
    setCurrentImage((index) => (index - 1 + heroImages.length) % heroImages.length)
  }

  const nextImage = () => {
    setCurrentImage((index) => (index + 1) % heroImages.length)
  }

  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-pink-100">
      <img
        src="/images/sallerose.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-110"
      />
      <div className="absolute inset-0 bg-blue-950/25" aria-hidden="true" />
      <div className="absolute inset-0 bg-linear-to-r from-blue-950/45 via-blue-950/15 to-transparent" aria-hidden="true" />
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-pink-200/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />

      <div className="relative mx-auto grid min-h-130 max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[0.92fr_1.08fr] lg:px-10">
        <div className="relative z-10 py-4 lg:py-8">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm backdrop-blur">
            Votre intérieur, sublimé
          </span>

          <h1 className="font-serif text-4xl font-bold leading-[1.08] text-white drop-shadow-sm sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            {title[0]} <br />
            {title[1]} <span className="relative text-pink-300">
              {accent}
              <svg className="absolute -bottom-3 left-0 w-full text-pink-300" viewBox="0 0 220 18" fill="none" aria-hidden="true">
                <path d="M3 13C54 2 145 3 217 10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl font-serif text-base italic leading-relaxed text-white/90 sm:mt-7 sm:text-lg">
            {description}
          </p>

          <ul className="mt-7 grid gap-3 text-sm text-white/90 sm:grid-cols-1">
            {benefits.map((item) => (
              <li key={item} className="flex items-center gap-3 font-medium">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pink-500 text-white shadow-sm shadow-pink-200">
                  <Check size={13} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <PinkButton className="justify-center px-7 py-3 shadow-lg shadow-pink-900/30" href="#services">
              {primaryCta} <ArrowRight size={16} />
            </PinkButton>
            <a href="#realisations" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/20">
              {secondaryCta}
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
                <Play size={13} className="fill-white text-white" />
              </span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-170 lg:mx-0 lg:ml-auto">
          <div className="absolute -inset-4 -rotate-2 rounded-[2.5rem] bg-pink-300/25" />
          <div className="relative overflow-hidden rounded-4xl rounded-bl-[5.5rem] border-[6px] border-white bg-slate-200 shadow-[0_24px_60px_-20px_rgba(30,58,138,.45)]">
            <img
              key={heroImages[currentImage]}
              src={heroImages[currentImage]}
              alt={imageAlt}
              className="h-107.5 w-full object-cover transition-opacity duration-300 sm:h-125 lg:h-135"
            />
            <div className="absolute inset-0 bg-linear-to-t from-blue-950/20 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-5 right-5 flex gap-2 rounded-full bg-white/95 p-1.5 shadow-lg backdrop-blur">
            <button
              type="button"
              aria-label="Image précédente"
              onClick={previousImage}
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-100 bg-white text-pink-500 transition hover:bg-pink-50"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Image suivante"
              onClick={nextImage}
              className="grid h-11 w-11 place-items-center rounded-full bg-blue-900 text-white transition hover:bg-pink-500"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="absolute -left-5 top-8 hidden rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur sm:block">
            <p className="font-serif text-2xl font-bold text-pink-500">10+</p>
            <p className="text-xs font-semibold text-blue-900">années d'expérience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
