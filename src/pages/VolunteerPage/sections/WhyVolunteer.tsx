import { Button } from "@components/Button/Button";
import layout from "@styles/layout.module.css";
import { VOLUNTEER_MAILTO } from "@consts/contact";
import styles from "./WhyVolunteer.module.css";

export const WhyVolunteer = () => (
	<section className={`${layout.wrap} ${styles.why}`} aria-labelledby="why-title">
		<h2 id="why-title" className={styles.heading}>
			¿Por qué ser voluntario?
		</h2>
		<div className={styles.body}>
			<p>
				Ser voluntario significa cuidar, alimentar y dar cariño a los gatos que más nos
				necesitan. <strong>Con solo dos horas al mes</strong>, puedes marcar la
				diferencia. ¡Únete a nuestro equipo y cambia vidas!
			</p>
			<Button variant="primary" text="Quiero ser voluntario" href={VOLUNTEER_MAILTO} />
		</div>
	</section>
);
