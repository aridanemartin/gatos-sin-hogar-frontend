import { TestimonialsSlider } from "@components/TestimonialsSlider/TestimonialsSlider";
import styles from "./VolunteerPage.module.css";
import { slides } from "@components/TestimonialsSlider/testimonialData";
import { StaticCards } from "@components/StaticCards/StaticCards";
import { Button } from "@components/Button/Button";
import { SideImageText } from "@components/SideImageText/SideImageText";
import volunteersImageSrc from "@assets/pictures/volunteers.webp";
import { Title } from "@components/Title/Title";
import { TitleVariant } from "@components/Title/Title.types";

export const VolunteerPage = () => {
	return (
		<div>
			<Title variant={TitleVariant.H2} className={styles.pageTitle}>
				VOLUNTARIOS
			</Title>
			<SideImageText
				className={styles.intro}
				imageSrc={volunteersImageSrc}
				imageAlt="Volunteer"
				imagePosition="top"
			>
				<h2 className={styles.introTitle}>
					Llenamos las barrigas, <br />
					cuidamos las heridas,
					<br /> pero sobre todo...
					<br />
					les damos una segunda oportunidad.{" "}
				</h2>
				<p className={styles.introText}>
					Ser voluntario significa cuidar, alimentar y dar cariño a los gatos
					que más nos necesitan. Con solo dos horas al mes, puedes marcar la
					diferencia. ¡Únete a nuestro equipo y cambia vidas!
				</p>
			</SideImageText>
			<section className={styles.joinUs}>
				<p>
					Con tan solo dos horas disponibles al mes puedes unirte a nuestro
					equipo!
				</p>
				<Button onClick={() => {}} text="¡Quiero ser voluntario!" />
			</section>

			<Title variant={TitleVariant.H2}>ACTIVIDADES</Title>
			<StaticCards />
			<Title variant={TitleVariant.H2}>TESTIMONIOS</Title>
			<TestimonialsSlider slides={slides} />
		</div>
	);
};
