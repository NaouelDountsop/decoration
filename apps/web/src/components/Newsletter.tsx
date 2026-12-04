import { ArrowRight, Mail } from 'lucide-react'
import { useState } from 'react'
import { site } from '../data/site'
import SocialIcon from './SocialIcon'
import { PinkButton } from './ui'

export default function Newsletter() {
  const { title, subtitle, placeholder, cta, followTitle } = site.newsletter
  const [email, setEmail] = useState('')
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-5">
        <div className="flex items-center gap-3">
          <Mail size={36} className="text-pink-300" />
          <div>
            <p className="font-serif text-xl font-bold">{title}</p>
            <p className="text-xs">{subtitle}</p>
          </div>
        </div>
        <form
          className="flex w-full max-w-md overflow-hidden rounded-full bg-white p-1"
          onSubmit={(event) => {
            event.preventDefault()
            setEmail('')
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="flex-1 bg-transparent px-4 text-sm text-slate-800 outline-none"
          />
          <PinkButton type="submit">{cta} <ArrowRight size={14} /></PinkButton>
        </form>
        <div className="text-center">
          <p className="mb-2 text-sm font-semibold">{followTitle}</p>
          <div className="flex gap-3">
            {site.contact.socials.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} className="grid h-9 w-9 place-items-center rounded-full bg-white transition hover:opacity-75">
                <SocialIcon label={social.label} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
