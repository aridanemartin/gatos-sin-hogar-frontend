import { Button } from "@components/Button/Button";
import layout from "@styles/layout.module.css";
import { VOLUNTEER_MAILTO } from "@consts/contact";
import volunteersImgSrc from "@assets/pictures/volunteers.webp";
import styles from "./VolunteerHero.module.css";

export const VolunteerHero = () => (
	<section className={styles.hero}>
		<img
			className={styles.image}
			src={volunteersImgSrc}
			alt="Grupo de voluntarios con un gato en brazos"
			{...{ fetchpriority: "high" }}
		/>
		<div className={`${layout.wrap} ${styles.content}`}>
			<p className={styles.eyebrow}>Voluntariado</p>
			<h1 className={styles.title}>
				Llenamos las barrigas, cuidamos las heridas y les damos una segunda
				oportunidad.
			</h1>
			<p className={styles.lead}>
				Ser voluntario significa cuidar, alimentar y dar cariño a los gatos que más
				nos necesitan. Con solo dos horas al mes, puedes marcar la diferencia. ¡Únete
				a nuestro equipo y cambia vidas!
			</p>
			<Button variant="primary" text="Quiero ser voluntario" href={VOLUNTEER_MAILTO} />
		</div>
	</section>
);
