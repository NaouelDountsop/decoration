import { Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../data/site'
import SocialIcon from './SocialIcon'

export default function TopBar() {
  const { phone, email, address, socials } = site.contact
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-[11px] sm:px-6 sm:text-xs">
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 sm:gap-6">
          <span className="flex items-center gap-1.5 whitespace-nowrap sm:gap-2"><Phone size={13} className="shrink-0" /> {phone}</span>
          <span className="hidden min-w-0 items-center gap-2 sm:flex"><Mail size={14} className="shrink-0" /> <span className="truncate">{email}</span></span>
          <span className="flex min-w-0 items-center gap-1.5 sm:gap-2"><MapPin size={13} className="shrink-0" /> <span className="truncate">{address}</span></span>
        </div>
        <div className="flex shrink-0 gap-3 font-semibold sm:gap-4">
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
