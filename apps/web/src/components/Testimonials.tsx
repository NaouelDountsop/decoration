import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { site } from '../data/site'
import { SectionTitle } from './ui'

export default function Testimonials() {
  const { title, subtitle, items, stars } = site.testimonials
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title={title} subtitle={subtitle} />
        <div className="flex items-center gap-3">
          <button className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pink-400 text-white"><ChevronLeft size={18} /></button>
          <div className="grid flex-1 gap-4 md:grid-cols-3">
            {items.map((item) => (
              <article key={item.name} className="flex gap-4 rounded-xl bg-white p-4 shadow-lg ring-1 ring-slate-100">
                <img src={item.img} alt={item.name} className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-pink-200" />
                <div>
                  <p className="text-xs italic text-slate-600">“ {item.text}</p>
                  <p className="mt-2 text-sm font-bold text-blue-900">{item.name}</p>
                  <div className="flex text-amber-400">
                    {Array.from({ length: stars }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <button className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pink-400 text-white"><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}
