import { Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../data/site'
import { ArrowLink, Logo } from './ui'

const linkHrefs: Record<string, string> = {
  Accueil: '#accueil',
  'Nos services': '#services',
  'Nos réalisations': '#realisations',
  'À propos': '#contact',
  Contact: '#contact',
}

export default function Footer() {
  const { links, payments, copyright, tagline } = site.footer
  const { phone, email, address } = site.contact
  return (
    <footer id="contact" className="bg-blue-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        <Logo light />
        <div>
          <h4 className="mb-3 font-semibold">Liens utiles</h4>
          <ul className="space-y-1.5 text-sm">
            {links.map((link) => (
              <li key={link}><ArrowLink href={linkHrefs[link]}>{link}</ArrowLink></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Nos coordonnées</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone size={14} className="shrink-0" /> {phone}</li>
            <li className="flex min-w-0 items-center gap-2"><Mail size={14} className="shrink-0" /> <span className="truncate">{email}</span></li>
            <li className="flex items-center gap-2"><MapPin size={14} className="shrink-0" /> {address}</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Paiement sécurisé</h4>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            {payments.map((payment) => (
              <span key={payment.label} className={payment.className}>{payment.label}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6">
          <p>{copyright}</p>
          <p className="font-serif italic text-pink-300">{tagline}</p>
        </div>
      </div>
    </footer>
  )
}
