import type { MouseEventHandler, ReactNode } from 'react'
import { ArrowRight, ArrowUp, Check, Home } from 'lucide-react'
import { site, whatsappLink } from '../data/site'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
      <Home className="h-10 w-10 shrink-0 text-pink-500 sm:h-12 sm:w-12" strokeWidth={1.5} />
      <div className="min-w-0">
        <p className={`font-serif text-xl font-bold leading-none sm:text-2xl ${light ? 'text-white' : 'text-blue-900'}`}>
          {site.brand.name} <span className="text-pink-500">{site.brand.accent}</span>
        </p>
        <p className={`mt-1 text-[11px] italic leading-snug sm:text-xs ${light ? 'text-white/80' : 'text-blue-900'}`}>
          {site.brand.tagline}
        </p>
      </div>
    </div>
  )
}

interface PinkButtonProps {
  children: ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: MouseEventHandler<HTMLButtonElement>
  href?: string
  external?: boolean
}

export function PinkButton({ children, className = '', type = 'button', onClick, href, external = false }: PinkButtonProps) {
  const classes = `inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-pink-600 ${className}`
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 text-center">
      <div className="flex items-center justify-center gap-4">
        <span className="h-px w-24 bg-pink-300" />
        <h2 className="font-serif text-2xl font-bold text-blue-900">{title}</h2>
        <span className="h-px w-24 bg-pink-300" />
      </div>
      <p className="mt-1 text-sm italic text-blue-800">{subtitle}</p>
    </div>
  )
}

export function CheckItem({ children, variant = 'pink' }: { children: ReactNode; variant?: 'pink' | 'blue' }) {
  const pink = variant === 'pink'
  return (
    <li className="flex items-center gap-2">
      <span className={`grid shrink-0 place-items-center rounded-full text-white ${pink ? 'h-5 w-5 bg-pink-500' : 'h-4 w-4 bg-blue-600'}`}>
        <Check size={pink ? 12 : 10} />
      </span>
      {children}
    </li>
  )
}

export function ArrowLink({ children, href = '#', className = '' }: { children: ReactNode; href?: string; className?: string }) {
  return (
    <a href={href} className={`inline-flex items-center gap-2 hover:text-pink-300 ${className}`}>
      <ArrowRight size={12} /> {children}
    </a>
  )
}

export function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fill="#25d366"
        d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3 29l6.6-2c1.9 1 4 1.6 6.4 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3Z"
      />
      <path
        fill="#fff"
        d="M22.6 19.2c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 3.4 1.4 3.4.9 4 .9.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4Z"
      />
    </svg>
  )
}

export function ScrollToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Revenir en haut de la page"
      className="fixed bottom-20 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-pink-500 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-1 hover:bg-pink-600 sm:bottom-24 sm:right-6 sm:h-14 sm:w-14"
    >
      <ArrowUp className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
    </button>
  )
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Bonjour, j'aimerais avoir des informations sur vos articles.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactez-nous sur WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition-transform hover:scale-110 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <WhatsAppLogo className="h-10 w-10 sm:h-11 sm:w-11" />
    </a>
  )
}
