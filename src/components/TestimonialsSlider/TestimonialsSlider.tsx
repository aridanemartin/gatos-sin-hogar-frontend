import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";
import layout from "@styles/layout.module.css";
import type { Testimonial } from "./testimonialData";

import "swiper/css";
import "swiper/css/pagination";
import styles from "./TestimonialsSlider.module.css";

interface TestimonialsSliderProps {
	slides: Testimonial[];
	/** Full-width tinted band with its own page container (pages without one, e.g. home). */
	fullBleed?: boolean;
}

export const TestimonialsSlider = ({ slides, fullBleed = false }: TestimonialsSliderProps) => (
	<section
		className={fullBleed ? styles.band : styles.contained}
		aria-label="Testimonios de voluntarios"
	>
		<div className={fullBleed ? layout.wrap : undefined}>
			<Swiper
				modules={[Pagination, A11y]}
				pagination={{ clickable: true }}
				a11y={{
					paginationBulletMessage: "Ir al testimonio {{index}}",
					prevSlideMessage: "Testimonio anterior",
					nextSlideMessage: "Testimonio siguiente",
				}}
				autoHeight
			>
				{slides.map((slide) => (
					<SwiperSlide key={slide.personName}>
						<figure className={styles.testimonial}>
							<img
								className={styles.image}
								src={slide.image.src}
								alt=""
								loading="lazy"
							/>
							<div>
								<blockquote className={styles.quote}>«{slide.quote}»</blockquote>
								<figcaption className={styles.person}>{slide.personName}</figcaption>
							</div>
						</figure>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	</section>
);
