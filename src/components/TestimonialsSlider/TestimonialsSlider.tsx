import { useCallback, useEffect, useRef, useState } from "react";
import layout from "@styles/layout.module.css";
import type { Testimonial } from "./testimonialData";
import styles from "./TestimonialsSlider.module.css";

interface TestimonialsSliderProps {
	slides: Testimonial[];
	/** Full-width tinted band with its own page container (pages without one, e.g. home). */
	fullBleed?: boolean;
}

/**
 * Testimonial cards. Desktop shows them all in a row; on mobile they scroll
 * sideways with native scroll snapping, plus arrows for people who do not swipe.
 */
export const TestimonialsSlider = ({ slides, fullBleed = false }: TestimonialsSliderProps) => {
	const trackRef = useRef<HTMLUListElement>(null);
	const [atStart, setAtStart] = useState(true);
	const [atEnd, setAtEnd] = useState(false);

	const updateEdges = useCallback(() => {
		const track = trackRef.current;
		if (!track) return;
		// 1px tolerance for sub-pixel scroll positions.
		setAtStart(track.scrollLeft <= 1);
		setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
	}, []);

	useEffect(() => {
		updateEdges();
		window.addEventListener("resize", updateEdges);
		return () => window.removeEventListener("resize", updateEdges);
	}, [updateEdges]);

	const scrollByCard = (direction: 1 | -1) => {
		const track = trackRef.current;
		const card = track?.firstElementChild as HTMLElement | null;
		if (!track || !card) return;
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const step = card.offsetWidth + gap;
		// Aim at the next card from the nearest one, so quick repeated taps
		// during the smooth scroll still move one card each.
		const target = (Math.round(track.scrollLeft / step) + direction) * step;
		track.scrollTo({ left: target, behavior: "smooth" });
	};

	return (
		<section
			className={fullBleed ? styles.band : styles.contained}
			aria-labelledby="testimonials-title"
		>
			<div className={fullBleed ? layout.wrap : undefined}>
				<div className={styles.head}>
					<h2 id="testimonials-title" className={styles.title}>
						Lo que dicen quienes ya ayudan
					</h2>
					<div className={styles.arrows}>
						<button
							type="button"
							className={styles.arrow}
							onClick={() => scrollByCard(-1)}
							disabled={atStart}
							aria-label="Testimonio anterior"
						>
							<span aria-hidden="true">←</span>
						</button>
						<button
							type="button"
							className={styles.arrow}
							onClick={() => scrollByCard(1)}
							disabled={atEnd}
							aria-label="Testimonio siguiente"
						>
							<span aria-hidden="true">→</span>
						</button>
					</div>
				</div>
				<ul ref={trackRef} className={styles.track} onScroll={updateEdges}>
					{slides.map((slide) => (
						<li key={slide.personName} className={styles.card}>
							<figure>
								<img
									className={styles.image}
									src={slide.image.src}
									alt={slide.image.alt}
									loading="lazy"
								/>
								<div className={styles.content}>
									<blockquote className={styles.quote}>«{slide.quote}»</blockquote>
									<figcaption className={styles.person}>{slide.personName}</figcaption>
								</div>
							</figure>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};
