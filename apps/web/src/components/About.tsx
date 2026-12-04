import { ArrowRight } from 'lucide-react'
import { site } from '../data/site'
import { CheckItem, PinkButton } from './ui'

export default function About() {
  const { title, text, points, cta, image, imageAlt, quote } = site.about
  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-pink-100">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1.2fr_0.8fr]">
        <img src={image} alt={imageAlt} className="h-72 w-full object-cover" />
        <div className="px-6 py-6 lg:px-0">
          <h2 className="font-serif text-xl font-bold text-blue-900">{title}</h2>
          <p className="mt-3 text-sm text-slate-700">{text}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            {points.map((point) => <CheckItem key={point} variant="blue">{point}</CheckItem>)}
          </ul>
          <PinkButton className="mt-4 px-4! py-2! text-xs!">
            {cta} <ArrowRight size={12} />
          </PinkButton>
        </div>
        <p className="px-6 text-center font-serif text-xl italic text-blue-900">
          « {quote[0]} <br /> {quote[1]} »
        </p>
      </div>
    </section>
  )
}
