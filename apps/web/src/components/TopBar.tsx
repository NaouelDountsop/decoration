import { Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../data/site'
import SocialIcon from './SocialIcon'

export default function TopBar() {
  const { phone, email, address, socials } = site.contact
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-6">
          <span className="flex items-center gap-2"><Phone size={14} /> {phone}</span>
          <span className="flex items-center gap-2"><Mail size={14} /> {email}</span>
          <span className="flex items-center gap-2"><MapPin size={14} /> {address}</span>
        </div>
        <div className="flex gap-4 font-semibold">
          {socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label} className="grid h-6 w-6 place-items-center rounded-full bg-white transition hover:opacity-75">
              <SocialIcon label={social.label} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
