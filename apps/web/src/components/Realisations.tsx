import { useCallback, useEffect, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'

const PINK = '#ee1a85'
const NAVY = '#150f4f'
const GOLD = '#f4d9a0'

type Realisation = { src: string; alt: string }

const REALISATIONS: Realisation[] = [
	{ src: '/images/image1.jpg', alt: 'Réalisation 1 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image2.jpeg', alt: 'Réalisation 2 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image3.jpeg', alt: 'Réalisation 3 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image4.jpeg', alt: 'Réalisation 4 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image5.jpeg', alt: 'Réalisation 5 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image6.jpeg', alt: 'Réalisation 6 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image7.jpeg', alt: 'Réalisation 7 — décoration intérieure par Ismael Decor' },
	{ src: '/images/image8.jpeg', alt: 'Réalisation 8 — décoration intérieure par Ismael Decor' },
]

const ButterflyOutline = ({ className }: { className?: string }) => (
	<svg
		viewBox="0 0 100 100"
		className={className}
		fill="rgba(238,26,133,0.05)"
		stroke={PINK}
		strokeWidth="1.8"
		strokeLinecap="round"
		strokeLinejoin="round"
		opacity="0.55"
		aria-hidden="true"
	>
		<g>
			<path d="M50 46 C42 12 8 6 8 34 C8 52 34 58 50 50 Z" />
			<path d="M50 54 C34 56 16 68 24 84 C32 96 48 78 50 60 Z" />
			<path d="M22 28 C26 22 34 22 40 30" />
		</g>
		<g transform="translate(100,0) scale(-1,1)">
			<path d="M50 46 C42 12 8 6 8 34 C8 52 34 58 50 50 Z" />
			<path d="M50 54 C34 56 16 68 24 84 C32 96 48 78 50 60 Z" />
			<path d="M22 28 C26 22 34 22 40 30" />
		</g>
		<path d="M50 38 L50 66" />
		<path d="M50 38 C46 30 42 26 38 24 M50 38 C54 30 58 26 62 24" />
	</svg>
)

const Sparks = ({ className = '', flip = false }: { className?: string; flip?: boolean }) => (
	<svg
		viewBox="0 0 60 60"
		className={className}
		style={flip ? { transform: 'scaleX(-1)' } : undefined}
		fill="none"
		stroke={PINK}
		strokeWidth="7"
		strokeLinecap="round"
		aria-hidden="true"
	>
		<path d="M30 6 L24 26" />
		<path d="M46 14 L34 30" />
		<path d="M12 26 L24 34" />
	</svg>
)

const relativeOffset = (i: number, current: number, total: number) => {
	let d = i - current
	if (d > total / 2) d -= total
	if (d < -total / 2) d += total
	return d
}

const slotStyle = (offset: number): CSSProperties => {
	if (offset === 0)
		return {
			left: '23%',
			width: '54%',
			top: '0%',
			height: '100%',
			transform: 'rotate(0deg)',
			zIndex: 30,
			opacity: 1,
		}
	if (offset === -1)
		return {
			left: '2%',
			width: '24%',
			top: '11%',
			height: '78%',
			transform: 'rotate(-5deg)',
			zIndex: 20,
			opacity: 1,
		}
	if (offset === 1)
		return {
			left: '74%',
			width: '24%',
			top: '11%',
			height: '78%',
			transform: 'rotate(5deg)',
			zIndex: 20,
			opacity: 1,
		}
	return {
		left: '30%',
		width: '40%',
		top: '11%',
		height: '78%',
		transform: 'rotate(0deg) scale(.9)',
		zIndex: 10,
		opacity: 0,
		pointerEvents: 'none',
	}
}

type Props = {
	items?: Realisation[]
	autoPlay?: boolean
	interval?: number
}

export default function Realisations({
	items = REALISATIONS,
	autoPlay = true,
	interval = 5000,
}: Props) {
	const total = items.length
	const [current, setCurrent] = useState(Math.min(1, total - 1))
	const [paused, setPaused] = useState(false)
	const [zoomed, setZoomed] = useState(false)
	const [showAll, setShowAll] = useState(false)

	const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total])
	const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total])

	useEffect(() => {
		if (!autoPlay || paused || zoomed || showAll || total < 2) return
		const id = setInterval(next, interval)
		return () => clearInterval(id)
	}, [autoPlay, paused, zoomed, showAll, next, interval, total])

	useEffect(() => {
		if (!zoomed) return
		const onEscape = (e: globalThis.KeyboardEvent) => {
			if (e.key === 'Escape') setZoomed(false)
			if (e.key === 'ArrowLeft') prev()
			if (e.key === 'ArrowRight') next()
		}
		window.addEventListener('keydown', onEscape)
		return () => window.removeEventListener('keydown', onEscape)
	}, [zoomed, prev, next])

	const onKeyDown = (e: KeyboardEvent) => {
		if (e.key === 'ArrowLeft') prev()
		if (e.key === 'ArrowRight') next()
	}

	return (
		<section
			id="realisations"
			className="font-sans relative w-full overflow-hidden"
			style={{ background: '#fff' }}
		>
			<div
				className="pointer-events-none absolute -left-24 top-24 h-[420px] w-[320px] rounded-full opacity-70 blur-[2px]"
				style={{
					background: 'radial-gradient(circle at 40% 40%, #fbd3e6 0%, rgba(251,211,230,0) 70%)',
				}}
				aria-hidden="true"
			/>
			<div
				className="pointer-events-none absolute -left-10 -top-16 h-[260px] w-[260px] rounded-full"
				style={{
					background: 'radial-gradient(circle, #fde3ef 0%, rgba(253,227,239,0) 70%)',
				}}
				aria-hidden="true"
			/>

			<ButterflyOutline className="pointer-events-none absolute bottom-24 right-6 hidden h-24 w-24 md:block lg:right-14" />

			<div className="relative z-10 mx-auto flex max-w-[1672px] flex-col items-stretch px-4 pb-16 pt-8 sm:px-8">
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
						Nos réalisations
					</span>
				</div>

				<h2 className="font-serif text-4xl font-bold leading-[1.06] sm:text-5xl md:text-6xl lg:text-[68px]" style={{ color: NAVY }}>
					Des réalisations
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

				<p className="mt-8 max-w-[520px] text-base leading-relaxed text-slate-700 sm:text-lg">
					Un savoir-faire unique pour des espaces élégants et harmonieux.
				</p>

				{!showAll && (
				<div
					className="relative mt-8 w-full outline-none"
					tabIndex={0}
					role="region"
					aria-roledescription="carrousel"
					aria-label="Nos réalisations"
					onKeyDown={onKeyDown}
					onMouseEnter={() => setPaused(true)}
					onMouseLeave={() => setPaused(false)}
				>
					<Sparks className="pointer-events-none absolute left-[7%] top-[-6%] z-40 h-12 w-12 sm:h-16 sm:w-16" />
					<Sparks
						className="pointer-events-none absolute right-[7%] top-[-6%] z-40 h-12 w-12 sm:h-16 sm:w-16"
						flip
					/>

					<div className="relative mx-auto h-[260px] w-full sm:h-[360px] lg:h-[470px]">
						{items.map((item, i) => {
							const offset = relativeOffset(i, current, total)
							const isCenter = offset === 0
							return (
								<figure
									key={item.src}
									onClick={() => (offset === -1 ? prev() : offset === 1 ? next() : setZoomed(true))}
									className={`realisation-slide ${isCenter ? 'realisation-slide--center' : 'realisation-slide--side'} absolute overflow-hidden rounded-[18px] bg-white transition-all duration-700 ease-out sm:rounded-[28px]`}
									style={{
										...slotStyle(offset),
										border: `${isCenter ? 5 : 4}px solid ${isCenter ? '#fde9c2' : '#fff3dc'}`,
										boxShadow: isCenter
											? `0 0 0 3px ${GOLD}55, 0 24px 50px rgba(238,26,133,0.22)`
											: '0 14px 30px rgba(238,26,133,0.18)',
										cursor: 'pointer',
									}}
									aria-hidden={!isCenter}
								>
									<img
										src={item.src}
										alt={item.alt}
										className="h-full w-full object-cover"
										draggable={false}
									/>
								</figure>
							)
						})}
					</div>

					<button
						type="button"
						onClick={prev}
						aria-label="Réalisation précédente"
						className="absolute left-0 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110 sm:h-[68px] sm:w-[68px]"
						style={{
							backgroundColor: PINK,
							boxShadow: '0 0 0 4px #fff, 0 10px 22px rgba(238,26,133,0.4)',
						}}
					>
						<ChevronLeft className="h-5 w-5 sm:h-8 sm:w-8" strokeWidth={3} />
					</button>
					<button
						type="button"
						onClick={next}
						aria-label="Réalisation suivante"
						className="absolute right-0 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110 sm:h-[68px] sm:w-[68px]"
						style={{
							backgroundColor: PINK,
							boxShadow: '0 0 0 4px #fff, 0 10px 22px rgba(238,26,133,0.4)',
						}}
					>
						<ChevronRight className="h-5 w-5 sm:h-8 sm:w-8" strokeWidth={3} />
					</button>
				</div>
				)}

				{showAll && (
					<div className="mt-8 w-full overflow-hidden" aria-label="Toutes nos réalisations">
						<div
							className="flex w-max"
							style={{ animation: 'real-marquee 40s linear infinite' }}
						>
							{[...items, ...items].map((item, i) => (
								<img
									key={`${item.src}-${i}`}
									src={item.src}
									alt={item.alt}
									className="mr-4 h-[220px] w-[320px] shrink-0 rounded-2xl border-4 border-[#fde9c2] object-cover shadow-lg sm:h-[300px] sm:w-[440px]"
								/>
							))}
						</div>
					</div>
				)}

				<button
					type="button"
					onClick={() => setShowAll((value) => !value)}
					className="mt-8 inline-flex self-center items-center gap-3 rounded-full px-6 py-3.5 text-base font-semibold text-white transition-transform hover:-translate-y-0.5 sm:px-9 sm:py-4 sm:text-[17px]"
					style={{
						backgroundColor: PINK,
						boxShadow: '0 12px 26px rgba(238,26,133,0.35)',
					}}
				>
					{showAll ? 'Revenir au carrousel' : 'Voir toutes nos réalisations'}
					<ArrowRight className="h-5 w-5" strokeWidth={2.2} />
				</button>
			</div>

			{zoomed && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-[#150f4f]/85 p-4 backdrop-blur-sm"
					role="dialog"
					aria-modal="true"
					aria-label="Aperçu de la réalisation"
					onClick={() => setZoomed(false)}
				>
					<button
						type="button"
						onClick={() => setZoomed(false)}
						aria-label="Fermer l'aperçu"
						className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#150f4f] shadow-lg transition hover:scale-110"
					>
						<X className="h-6 w-6" strokeWidth={2.5} />
					</button>
					<figure
						className="max-h-[90vh] max-w-[1100px] overflow-hidden rounded-2xl border-[5px] border-[#fde9c2] shadow-2xl"
						onClick={(e) => e.stopPropagation()}
					>
						<img
							src={items[current].src}
							alt={items[current].alt}
							className="max-h-[calc(90vh-10px)] w-full object-contain"
						/>
						<figcaption className="bg-white px-6 py-4 text-center text-sm font-semibold text-[#150f4f]">
							{items[current].alt}
						</figcaption>
					</figure>
				</div>
			)}
		</section>
	)
}
