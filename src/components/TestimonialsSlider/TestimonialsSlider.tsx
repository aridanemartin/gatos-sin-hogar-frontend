import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import quotesIcon from "@assets/icons/quotes.png";
import type { Testimonial } from "./testimonialData";

import "swiper/css";
import "swiper/css/navigation";
import styles from "./TestimonialsSlider.module.css";

interface TestimonialsSliderProps {
	slides: Testimonial[];
}

export const TestimonialsSlider = ({ slides }: TestimonialsSliderProps) => {
	return (
		<Swiper navigation={true} modules={[Navigation]}>
			{slides.map((slide) => (
				<SwiperSlide key={slide.personName} className={styles.slide}>
					<div className={styles.testimonial}>
						<div className={styles.quotes}>
							<img src={quotesIcon} alt="" />
						</div>
						<div className={styles.body}>
							<img
								className={styles.image}
								src={slide.image.src}
								alt={slide.image.alt}
							/>
							<div className={styles.text}>
								<h3 className={styles.quote}>"{slide.quote}"</h3>
								<p className={styles.person}>{slide.personName}</p>
							</div>
						</div>
						<Link className={styles.link} to={slide.link.to}>
							{slide.link.text}
						</Link>
					</div>
				</SwiperSlide>
			))}
		</Swiper>
	);
};
