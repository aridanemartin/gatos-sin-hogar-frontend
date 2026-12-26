import { TestimonialsSlider } from "@components/TestimonialsSlider/TestimonialsSlider";
import { slides } from "@components/TestimonialsSlider/testimonialData";
import { Hero } from "./sections/Hero";
import { MissionStrip } from "./sections/MissionStrip";
import { AboutUs } from "./sections/AboutUs";
import { ClosingCta } from "./sections/ClosingCta";

export const HomePage = () => (
	<>
		<Hero />
		<MissionStrip />
		<AboutUs />
		<TestimonialsSlider slides={slides} fullBleed />
		<ClosingCta />
	</>
);
