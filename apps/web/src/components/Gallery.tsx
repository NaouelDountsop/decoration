import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { whatsappLink } from '../data/site'
import { WhatsAppLogo } from './ui'
import {
	ArrowRight,
	BedDouble,
	ChevronDown,
	ChevronUp,
	Flame,
	Gem,
	Handshake,
	LayoutGrid,
	ShieldCheck,
	Sofa,
	Star,
	X,
} from 'lucide-react'

const PINK = '#f0148c'
const NAVY = '#14104a'
const CREAM = '#fdf1dc'
type Category = 'all' | 'linge' | 'rideaux' | 'coussins' | 'decoration'

type Product = {
	title: string
	subtitle: string
	image: string
	category: Exclude<Category, 'all'>
	badge?: 'Nouveau' | 'Populaire'
}

const PRODUCTS: Product[] = [
	{
		title: 'Couvre-lit Élégance',
		subtitle: 'Douceur et raffinement pour votre lit',
		image: '/images/couvrelit1.jpg',
		category: 'linge',
	},
	{
		title: 'Couvre-lit Douceur',
		subtitle: 'Un confort chaleureux au quotidien',
		image: '/images/couvrelit2.jpg',
		category: 'linge',
	},
	{
		title: 'Couvre-lit Prestige',
		subtitle: 'Une finition soignée pour votre chambre',
		image: '/images/couvrelit3.jpg',
		category: 'linge',
	},
	{
		title: 'Couvre-lit Royal',
		subtitle: 'L\'élégance qui sublime votre intérieur',
		image: '/images/couvrelit4.jpg',
		category: 'linge',
	},
	{
		title: 'Drap Élégance',
		subtitle: 'Une douceur incomparable pour vos nuits',
		image: '/images/drap1.jpg',
		category: 'linge',
		badge: 'Nouveau',
	},
	{
		title: 'Drap Douceur',
		subtitle: 'Confort et fraîcheur au quotidien',
		image: '/images/drap2.jpg',
		category: 'linge',
	},
	{
		title: 'Drap Prestige',
		subtitle: 'Une finition raffinée pour votre chambre',
		image: '/images/drap3.jpg',
		category: 'linge',
	},
	{
		title: 'Drap Royal',
		subtitle: 'L\'élégance au service de votre confort',
		image: '/images/drap4.jpg',
		category: 'linge',
	},
	{
		title: 'Drap Confort',
		subtitle: 'Un toucher doux et agréable',
		image: '/images/drap5.jpg',
		category: 'linge',
	},
	{
		title: 'Rideau Élégance',
		subtitle: 'Une touche de raffinement pour votre intérieur',
		image: '/images/rideau1.jpg',
		category: 'rideaux',
		badge: 'Nouveau',
	},
	{
		title: 'Rideau Douceur',
		subtitle: 'Lumière tamisée et ambiance chaleureuse',
		image: '/images/rideau2.jpg',
		category: 'rideaux',
	},
	{
		title: 'Rideau Prestige',
		subtitle: 'Le luxe dans chaque détail',
		image: '/images/rideau3.jpg',
		category: 'rideaux',
	},
	{
		title: 'Rideau Royal',
		subtitle: 'Une élégance intemporelle',
		image: '/images/rideau4.jpg',
		category: 'rideaux',
	},
	{
		title: 'Rideau Confort',
		subtitle: 'Pour une atmosphère cosy chez vous',
		image: '/images/rideau5.jpg',
		category: 'rideaux',
	},
	{
		title: 'Rideau Moderne',
		subtitle: 'Un design contemporain et soigné',
		image: '/images/rideau6.jpg',
		category: 'rideaux',
	},
	{
		title: 'Coussin Élégance',
		subtitle: 'Un accent raffiné pour votre canapé',
		image: '/images/coussin1.jpg',
		category: 'coussins',
		badge: 'Nouveau',
	},
	{
		title: 'Coussin Douceur',
		subtitle: 'Un confort moelleux au quotidien',
		image: '/images/coussin2.jpg',
		category: 'coussins',
	},
	{
		title: 'Coussin Prestige',
		subtitle: 'Une finition soignée et élégante',
		image: '/images/coussin3.jpg',
		category: 'coussins',
	},
	{
		title: 'Coussin Royal',
		subtitle: 'Le charme d’un intérieur sublimé',
		image: '/images/coussin4.jpg',
		category: 'coussins',
	},
	{
		title: 'Coussin Confort',
		subtitle: 'Une touche chaleureuse chez vous',
		image: '/images/coussin5.jpg',
		category: 'coussins',
	},
	{
		title: 'Coussin Moderne',
		subtitle: 'Un style contemporain et coloré',
		image: '/images/coussin6.jpg',
		category: 'coussins',
	},
	{
		title: 'Coussin Harmonie',
		subtitle: 'L’alliance parfaite du style et du confort',
		image: '/images/coussin7.jpg',
		category: 'coussins',
	},
	{
		title: 'Décoration Charme',
		subtitle: 'Un détail qui change tout dans votre intérieur',
		image: '/images/deco1.jpg',
		category: 'decoration',
		badge: 'Nouveau',
	},
	{
		title: 'Décoration Harmonie',
		subtitle: 'La touche finale pour une ambiance unique',
		image: '/images/deco2.jpg',
		category: 'decoration',
	},
]

const CurtainsIcon = ({ className }: { className?: string }) => (
	<svg
		viewBox="0 0 24 24"
		className={className}
		fill="none"
		stroke="currentColor"
		strokeWidth="1.7"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="M3 3h18" />
		<path d="M5 3v18M19 3v18" />
		<path d="M5 3c0 6 3 9 5 18M5 3c2 5 4 9 3 18" />
		<path d="M19 3c0 6-3 9-5 18M19 3c-2 5-4 9-3 18" />
	</svg>
)

const CushionIcon = ({ className }: { className?: string }) => (
	<svg
		viewBox="0 0 24 24"
		className={className}
		fill="none"
		stroke="currentColor"
		strokeWidth="1.7"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="M4 5c5 1.5 11 1.5 16 0 -1.2 4.5-1.2 9.5 0 14 -5-1.5-11-1.5-16 0 1.2-4.5 1.2-9.5 0-14Z" />
	</svg>
)

const Leaf = ({ className }: { className?: string }) => (
	<svg viewBox="0 0 100 130" className={className} aria-hidden="true">
		<g fill={PINK} opacity="0.9">
			<path d="M50 125 C50 80 50 50 50 8" stroke={PINK} strokeWidth="3" fill="none" />
			<path d="M50 100 C30 98 14 82 10 58 C32 62 48 80 50 100Z" />
			<path d="M50 100 C70 98 86 82 90 58 C68 62 52 80 50 100Z" />
			<path d="M50 70 C32 66 20 52 18 30 C36 34 48 50 50 70Z" />
			<path d="M50 70 C68 66 80 52 82 30 C64 34 52 50 50 70Z" />
			<path d="M50 38 C42 32 38 22 40 8 C48 14 52 24 50 38Z" />
			<path d="M50 38 C58 32 62 22 60 8 C52 14 48 24 50 38Z" />
		</g>
	</svg>
)

const FILTERS: { id: Category; label: string; icon: ReactNode }[] = [
	{ id: 'all', label: 'Tous les articles', icon: <LayoutGrid className="h-7 w-7" fill="currentColor" strokeWidth={0} /> },
	{ id: 'linge', label: 'Linge de lit', icon: <BedDouble className="h-7 w-7" strokeWidth={1.6} /> },
	{ id: 'rideaux', label: 'Rideaux', icon: <CurtainsIcon className="h-7 w-7" /> },
	{ id: 'coussins', label: 'Coussins', icon: <CushionIcon className="h-7 w-7" /> },
	{ id: 'decoration', label: 'Décoration', icon: <Sofa className="h-7 w-7" strokeWidth={1.6} /> },
]

const ProductCard = ({ product, onZoom }: { product: Product; onZoom: (product: Product) => void }) => (
	<article
		className="group relative flex flex-col rounded-[28px] bg-white p-[3px] transition-transform duration-300 hover:-translate-y-1"
		style={{
			border: '1.5px solid #f6dcea',
			boxShadow: '0 14px 34px rgba(240,20,140,0.10)',
		}}
	>
		<div className="relative h-[300px] w-full overflow-hidden rounded-[24px] sm:h-[340px] lg:h-[365px]">
			<button
				type="button"
				onClick={() => onZoom(product)}
				aria-label={`Agrandir : ${product.title}`}
				className="h-full w-full cursor-zoom-in"
			>
				<img
					src={product.image}
					alt={product.title}
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
				/>
			</button>
			{product.badge && (
				<span
					className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-white"
					style={{ backgroundColor: PINK, boxShadow: '0 6px 14px rgba(240,20,140,0.35)' }}
				>
					{product.badge === 'Nouveau' ? (
						<Star className="h-4 w-4" fill="#fff" strokeWidth={0} />
					) : (
						<Flame className="h-4 w-4" fill="#fff" strokeWidth={0} />
					)}
					{product.badge}
				</span>
			)}
		</div>

		<div className="flex flex-1 flex-col items-center px-4 pb-5 pt-4 text-center">
			<h3 className="font-serif text-[20px] font-semibold leading-snug" style={{ color: NAVY }}>
				{product.title}
			</h3>
			<p className="mt-1 text-[15px]" style={{ color: '#4a4766' }}>
				{product.subtitle}
			</p>

			<a
				href={whatsappLink(`Bonjour, je suis intéressé(e) par : ${product.title}.`)}
				target="_blank"
				rel="noopener noreferrer"
				className="mt-5 inline-flex w-full max-w-[290px] items-center justify-center gap-3 rounded-full py-2 pl-2 pr-5 text-[15.5px] font-bold text-white transition-transform hover:scale-[1.03]"
				style={{
					background: `linear-gradient(90deg, ${PINK}, #ff3aa5)`,
					boxShadow: '0 10px 20px rgba(240,20,140,0.35)',
				}}
			>
				<span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
					<WhatsAppLogo className="h-7 w-7" />
				</span>
				Contacter via WhatsApp
			</a>
		</div>
	</article>
)

type Props = { products?: Product[] }

export default function Gallery({ products = PRODUCTS }: Props) {
	const [active, setActive] = useState<Category>('all')
	const [zoomed, setZoomed] = useState<Product | null>(null)
	const [expanded, setExpanded] = useState(false)

	useEffect(() => {
		if (!zoomed) return
		const onEscape = (e: globalThis.KeyboardEvent) => {
			if (e.key === 'Escape') setZoomed(null)
		}
		window.addEventListener('keydown', onEscape)
		return () => window.removeEventListener('keydown', onEscape)
	}, [zoomed])

	const visible = useMemo(
		() => (active === 'all' ? products : products.filter((p) => p.category === active)),
		[active, products],
	)
	const displayed = active === 'all' || expanded ? visible : visible.slice(0, 3)
	const hasMore = active !== 'all' && visible.length > 3

	return (
		<section
			id="galerie"
			className="relative w-full overflow-x-clip"
			style={{ background: '#fff' }}
		>

			<div className="pointer-events-none absolute right-[2%] top-[3%] hidden text-right lg:block">
				<p
					className="font-serif text-[40px] italic leading-none"
					style={{ color: NAVY, transform: 'rotate(-6deg)' }}
				>
					Style · Confort · Élégance
				</p>
				<svg
					viewBox="0 0 240 30"
					className="ml-auto mt-1 h-6 w-[220px]"
					fill="none"
					stroke={PINK}
					strokeWidth="3"
					strokeLinecap="round"
					aria-hidden="true"
				>
					<path d="M4 22 C60 6 150 6 220 12" />
				</svg>
			</div>

			<Leaf className="pointer-events-none absolute bottom-3 left-1 hidden h-[110px] w-[80px] md:block" />

			<div className="relative z-10 mx-auto max-w-[1536px] px-5 pb-20 pt-6 md:px-8">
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
						Notre galerie
					</span>
				</div>

				<h2 className="font-serif text-4xl font-bold leading-[1.06] sm:text-5xl md:text-6xl lg:text-[68px]" style={{ color: NAVY }}>
					Notre galerie
					<br />
					pour tous{' '}
					<span className="relative text-[#ec168c]">
						vos envies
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

				<p className="mt-8 max-w-[520px] text-base leading-relaxed text-slate-700 sm:text-lg">
					Découvrez nos articles de décoration et passez commande en nous contactant
				</p>

				<div
					className="sticky z-20 -mx-5 mt-8 border-b border-pink-100 bg-white/95 px-5 py-3 backdrop-blur sm:py-4 md:-mx-8 md:px-8"
					style={{ top: 'var(--header-height, 64px)' }}
					role="tablist"
				>
					<div className="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:gap-4 sm:overflow-visible sm:pb-0">
					{FILTERS.map((f) => {
						const isActive = active === f.id
						return (
							<button
								key={f.id}
								type="button"
								role="tab"
								aria-selected={isActive}
								onClick={() => {
									setActive(f.id)
									setExpanded(false)
								}}
								className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 sm:gap-3 sm:px-6 sm:py-3.5 sm:text-[17px]"
								style={
									isActive
										? { backgroundColor: PINK, color: '#fff', boxShadow: '0 10px 22px rgba(240,20,140,0.35)' }
										: {
												backgroundColor: CREAM,
												color: NAVY,
												boxShadow: '0 6px 14px rgba(244,217,160,0.45)',
												border: '1px solid #f8e6c4',
											}
								}
							>
								{f.icon}
								{f.label}
							</button>
						)
					})}
					</div>
				</div>

				<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{displayed.map((p) => (
						<ProductCard key={p.title} product={p} onZoom={setZoomed} />
					))}
				</div>
				{hasMore && (
					<div className="mt-8 flex justify-center">
						<button
							type="button"
							onClick={() => setExpanded((value) => !value)}
							className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-6 py-3 text-sm font-semibold text-pink-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-pink-50"
						>
							{expanded ? 'Voir moins' : 'Voir plus'}
							{expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
						</button>
					</div>
				)}
				{visible.length === 0 && (
					<p className="mt-10 text-center text-[18px]" style={{ color: NAVY }}>
						De nouveaux articles arrivent bientôt dans cette catégorie.
					</p>
				)}

				<div className="mt-10 grid items-center gap-6 lg:grid-cols-[1.35fr_1fr]">
					<ul
						className="flex flex-col items-stretch justify-around gap-4 rounded-[36px] px-6 py-5 sm:flex-row sm:items-center sm:rounded-full"
						style={{ backgroundColor: CREAM, boxShadow: '0 8px 22px rgba(244,217,160,0.4)' }}
					>
						{[
							{ label: 'Qualité Garantie', icon: <ShieldCheck className="h-10 w-10" fill={NAVY} stroke="#fff" strokeWidth={2} /> },
							{ label: 'Finition Soignée', icon: <Gem className="h-10 w-10" strokeWidth={1.8} style={{ color: NAVY }} /> },
							{ label: 'Satisfaction Client', icon: <Handshake className="h-10 w-10" strokeWidth={1.8} style={{ color: NAVY }} /> },
						].map((f, i) => (
							<li key={f.label} className="flex flex-1 items-center justify-center gap-3">
								<span style={{ color: NAVY }}>{f.icon}</span>
								<span className="text-[16px] font-medium" style={{ color: NAVY }}>
									{f.label}
								</span>
								{i < 2 && (
									<span
										className="ml-3 hidden h-9 w-[2px] sm:block"
										style={{ backgroundColor: '#e9bf72' }}
										aria-hidden="true"
									/>
								)}
							</li>
						))}
					</ul>

					<a
						href={whatsappLink("Bonjour, j'aimerais avoir des informations sur vos articles.")}
						target="_blank"
						rel="noopener noreferrer"
						className="group relative flex items-center rounded-full py-4 pl-24 pr-4 text-white transition-transform hover:scale-[1.02] sm:pl-28 sm:pr-6"
						style={{
							background: `linear-gradient(90deg, ${PINK}, #ff3aa5)`,
							boxShadow: '0 14px 30px rgba(240,20,140,0.4)',
						}}
					>
						<span
							className="absolute -left-2 top-1/2 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-white sm:h-[104px] sm:w-[104px]"
							style={{ boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
						>
							<WhatsAppLogo className="h-16 w-16 sm:h-[84px] sm:w-[84px]" />
						</span>
						<span className="min-w-0 flex-1 leading-tight">
							<span className="block text-sm sm:text-[16px]">Besoin d’un article ?</span>
							<span className="block text-base font-bold sm:text-[20px]">Contactez-nous sur WhatsApp</span>
						</span>
						<span className="ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-white" style={{ color: PINK }}>
							<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
						</span>
					</a>
				</div>
			</div>

			{zoomed && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-[#150f4f]/85 p-4 backdrop-blur-sm"
					role="dialog"
					aria-modal="true"
					aria-label={`Aperçu de ${zoomed.title}`}
					onClick={() => setZoomed(null)}
				>
					<button
						type="button"
						onClick={() => setZoomed(null)}
						aria-label="Fermer l'aperçu"
						className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#150f4f] shadow-lg transition hover:scale-110"
					>
						<X className="h-6 w-6" strokeWidth={2.5} />
					</button>
					<figure
						className="flex max-h-[92vh] w-full max-w-[900px] flex-col overflow-hidden rounded-2xl border-[5px] border-[#fde9c2] bg-white shadow-2xl"
						onClick={(e) => e.stopPropagation()}
					>
						<img
							src={zoomed.image}
							alt={zoomed.title}
							className="max-h-[68vh] w-full object-contain"
						/>
						<figcaption className="flex flex-col items-center gap-4 px-6 py-5 text-center">
							<div>
								<h3 className="font-serif text-xl font-semibold" style={{ color: NAVY }}>
									{zoomed.title}
								</h3>
								<p className="mt-1 text-sm text-slate-600">{zoomed.subtitle}</p>
							</div>
							<a
								href={whatsappLink(`Bonjour, je suis intéressé(e) par : ${zoomed.title}.`)}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-3 rounded-full py-2 pl-2 pr-6 text-[15px] font-bold text-white transition-transform hover:scale-105"
								style={{
									background: `linear-gradient(90deg, ${PINK}, #ff3aa5)`,
									boxShadow: '0 10px 20px rgba(240,20,140,0.35)',
								}}
							>
								<span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
									<WhatsAppLogo className="h-7 w-7" />
								</span>
								Contacter via WhatsApp
							</a>
						</figcaption>
					</figure>
				</div>
			)}
		</section>
	)
}
