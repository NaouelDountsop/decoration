import { ArrowRight } from 'lucide-react'
import { whatsappLink } from '../data/site'

const NAVY = '#12244f'
const PINK = '#e6177b'

export default function Services() {
	return (
		<section id="services" className="relative overflow-hidden bg-[#fff8fc] pb-8 sm:pb-10">
			<div className="relative mx-auto grid max-w-350 items-stretch px-4 pt-4 sm:px-6 lg:grid-cols-[48%_52%] lg:px-8 lg:pt-6">
				<div className="relative z-10 flex flex-col justify-start rounded-2xl border border-pink-100 bg-white/60 p-4 sm:p-6 lg:min-h-105 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pr-14 xl:pr-20">
					<div className="mb-6 flex items-center gap-3">
						<span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#f59e0b] shadow-sm">
							<span className="grid grid-cols-2 gap-1">
								<i className="h-2 w-2 bg-[#f59e0b]" />
								<i className="h-2 w-2 bg-[#f59e0b]" />
								<i className="h-2 w-2 bg-[#f59e0b]" />
								<i className="h-2 w-2 bg-[#f59e0b]" />
							</span>
						</span>
						<span className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: PINK }}>
							Nos services
						</span>
					</div>

					<h2 className="font-serif text-4xl font-bold leading-[1.06] sm:text-5xl md:text-6xl lg:text-[68px]" style={{ color: NAVY }}>
						Des solutions déco
						<br />
						pour tous{' '}
						<span className="relative text-[#ec168c]">
							vos espaces
							<svg
								viewBox="0 0 220 14"
								preserveAspectRatio="none"
								className="absolute -bottom-3 left-0 h-3 w-full"
								aria-hidden="true"
							>
								<path
									d="M2 9 C70 3 150 3 218 8"
									fill="none"
									stroke="#ec168c"
									strokeWidth="5"
									strokeLinecap="round"
								/>
							</svg>
						</span>
					</h2>

					<p className="mt-5 max-w-130 text-base leading-relaxed text-slate-700 sm:mt-8 sm:text-lg">
						Chez Ismael Decor, nous transformons vos idées en espaces uniques, élégants et harmonieux.
					</p>

					<div className="mt-5 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
						<a
							href={whatsappLink('Bonjour, je souhaite découvrir vos services de décoration.')}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1"
							style={{ backgroundColor: PINK }}
						>
							Découvrir nos services <ArrowRight className="h-4 w-4" />
						</a>
						<a
							href="#realisations"
							className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold shadow-sm transition hover:-translate-y-1"
							style={{ color: NAVY }}
						>
							<span
								className="grid h-7 w-7 place-items-center rounded-full text-white"
								style={{ backgroundColor: NAVY }}
							>
								<span className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-white" />
							</span>
							Voir nos réalisations
						</a>
					</div>
				</div>

				<div className="relative h-72 w-full self-center overflow-hidden rounded-2xl sm:h-96 lg:h-120 lg:rounded-l-[5rem]">
					<img
						src="/images/round cushions.jpg"
						alt="Salon décoré avec coussins ronds"
						className="h-full w-full object-cover object-center"
					/>
					<div className="absolute inset-0 bg-gradient-to-r from-[#fff8fc]/10 via-transparent to-transparent" />
				</div>
			</div>

			<div className="absolute bottom-0 left-0 h-16 w-[58%] bg-[#f1c40f]/30 [clip-path:polygon(0_100%,100%_30%,100%_100%)]" />
		</section>
	)
}
