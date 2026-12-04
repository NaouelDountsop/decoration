import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, Send, X } from 'lucide-react'
import { site, whatsappLink } from '../data/site'
import { Logo, PinkButton } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const devisHref = whatsappLink("Bonjour, je souhaite demander un devis pour un projet de décoration.")

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const update = () => {
      document.documentElement.style.setProperty('--header-height', `${bar.offsetHeight}px`)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(bar)
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 shadow-sm backdrop-blur">
      <div ref={barRef} className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-4 text-sm font-medium text-blue-900 xl:flex">
          {site.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                item.active
                  ? 'rounded-full bg-pink-500 px-4 py-1.5 text-white'
                  : 'flex items-center gap-1 hover:text-pink-500'
              }
            >
              {item.label}
              {item.dropdown && <ChevronDown size={14} />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <PinkButton className="hidden sm:inline-flex" href={devisHref} external>
            {site.quoteCta} <Send size={14} />
          </PinkButton>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-500 text-white shadow-sm xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-pink-100 bg-white px-4 py-4 sm:px-6 xl:hidden">
          {site.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={
                item.active
                  ? 'mb-1 flex items-center justify-between rounded-full bg-pink-500 px-4 py-2.5 text-sm font-medium text-white'
                  : 'mb-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-blue-900 hover:bg-pink-50'
              }
            >
              {item.label}
              {item.dropdown && <ChevronDown size={14} />}
            </a>
          ))}
          <PinkButton className="mt-3 w-full sm:hidden" href={devisHref} external>
            {site.quoteCta} <Send size={14} />
          </PinkButton>
        </nav>
      )}
    </header>
  )
}
