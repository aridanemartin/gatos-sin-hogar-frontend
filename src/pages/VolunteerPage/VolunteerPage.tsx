import { TestimonialsSlider } from "@components/TestimonialsSlider/TestimonialsSlider";
import { slides } from "@components/TestimonialsSlider/testimonialData";
import { VolunteerOpening } from "./sections/VolunteerOpening";
import { WhyVolunteer } from "./sections/WhyVolunteer";
import { ActivitiesList } from "./sections/ActivitiesList";
import { StickyJoinBar } from "./sections/StickyJoinBar";

export const VolunteerPage = () => (
	<>
		<VolunteerOpening />
		<WhyVolunteer />
		<ActivitiesList />
		<TestimonialsSlider slides={slides} fullBleed />
		<StickyJoinBar />
	</>
);
