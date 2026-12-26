import { Button } from "@components/Button/Button";
import { ClosingCta } from "@components/ClosingCta/ClosingCta";
import { TestimonialsSlider } from "@components/TestimonialsSlider/TestimonialsSlider";
import { slides } from "@components/TestimonialsSlider/testimonialData";
import { VOLUNTEER_MAILTO } from "@consts/contact";
import { VolunteerHero } from "./sections/VolunteerHero";
import { CommitmentStrip } from "./sections/CommitmentStrip";
import { ActivitiesList } from "./sections/ActivitiesList";
import { JoinSteps } from "./sections/JoinSteps";
import { StickyJoinBar } from "./sections/StickyJoinBar";

export const VolunteerPage = () => (
	<>
		<VolunteerHero />
		<CommitmentStrip />
		<ActivitiesList />
		<JoinSteps />
		<TestimonialsSlider slides={slides} fullBleed />
		<ClosingCta
			tone="dark"
			title="¿Te sumas? Las colonias te esperan."
			action={<Button variant="primary" text="Quiero ser voluntario" href={VOLUNTEER_MAILTO} />}
		/>
		<StickyJoinBar />
	</>
);
