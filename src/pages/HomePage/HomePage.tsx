import { TestimonialsSlider } from "@components/TestimonialsSlider/TestimonialsSlider";
import { slides } from "@components/TestimonialsSlider/testimonialData";
import { Hero } from "./sections/Hero";
import { MissionStrip } from "./sections/MissionStrip";
import { AboutUs } from "./sections/AboutUs";
import { ClosingCta } from "@components/ClosingCta/ClosingCta";
import { Button } from "@components/Button/Button";

export const HomePage = () => (
	<>
		<Hero />
		<MissionStrip />
		<AboutUs />
		<TestimonialsSlider slides={slides} fullBleed />
		<ClosingCta
			title="Con dos horas al mes ya cambias vidas."
			action={<Button variant="primary" text="Quiero ser voluntario" to="/voluntariado" />}
		/>
	</>
);
